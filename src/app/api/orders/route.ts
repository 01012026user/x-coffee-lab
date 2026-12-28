import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
const schema = z.object({
  customerName:z.string().min(2), customerEmail:z.string().email(), customerPhone:z.string().min(6),
  shippingAddress:z.string().min(5), country:z.string().min(2), postalCode:z.string().min(3),
  paymentMethod:z.string().min(2),
  items:z.array(z.object({ variantId:z.string(), quantity:z.number().int().min(1).max(50) })).min(1)
});
export async function POST(req:Request) {
  const parsed=schema.safeParse(await req.json().catch(()=>null));
  if(!parsed.success)return NextResponse.json({error:"Invalid order details",details:parsed.error.flatten()},{status:400});
  try {
    const result=await db.$transaction(async tx=>{
      const ids=parsed.data.items.map(i=>i.variantId);
      const variants=await tx.productVariant.findMany({where:{id:{in:ids}},include:{product:true}});
      if(variants.length!==ids.length)throw new Error("One or more products are unavailable");
      let subtotal=0;
      const rows=parsed.data.items.map(item=>{
        const variant=variants.find(v=>v.id===item.variantId)!;
        if(variant.stockQuantity<item.quantity)throw new Error(`Insufficient stock: ${variant.product.name}`);
        const unit=Number(variant.price);subtotal+=unit*item.quantity;
        return {variant,quantity:item.quantity,unit,sub:unit*item.quantity};
      });
      const shipping=subtotal>=1500?0:60;
      const order=await tx.order.create({data:{
        orderNumber:`XCL-${Date.now()}`,customerName:parsed.data.customerName,customerEmail:parsed.data.customerEmail,
        customerPhone:parsed.data.customerPhone,shippingAddress:parsed.data.shippingAddress,country:parsed.data.country,
        postalCode:parsed.data.postalCode,subtotal,shippingFee:shipping,total:subtotal+shipping,
        paymentMethod:parsed.data.paymentMethod,paymentStatus:"PENDING",orderStatus:"PENDING",
        items:{create:rows.map(r=>({productVariantId:r.variant.id,productName:r.variant.product.name,unitPrice:r.unit,quantity:r.quantity,subtotal:r.sub}))}
      }});
      for(const r of rows)await tx.productVariant.update({where:{id:r.variant.id},data:{stockQuantity:{decrement:r.quantity}}});
      return order;
    });
    return NextResponse.json({order:result,paymentStatus:"PENDING"},{status:201});
  } catch(e) { return NextResponse.json({error:e instanceof Error?e.message:"Unable to create order"},{status:400}); }
}
