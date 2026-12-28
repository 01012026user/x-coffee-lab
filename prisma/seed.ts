import { PrismaClient, ProductStatus, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
const db=new PrismaClient();
async function main(){
 const cats=["Whole Bean Coffee","Espresso","Filter Coffee","Single Origin","Limited Edition","Coffee Accessories"];
 const categoryMap=new Map<string,string>();
 for(const name of cats){const c=await db.category.upsert({where:{slug:name.toLowerCase().replaceAll(" ","-")},update:{},create:{name,slug:name.toLowerCase().replaceAll(" ","-")}});categoryMap.set(name,c.id);}
 const items=[
 ["Ethiopia Guji","ethiopia-guji","Filter Coffee",690,"Guji, Ethiopia","Jasmine · Peach · Bergamot","Light"],
 ["Colombia Huila","colombia-huila","Single Origin",590,"Huila, Colombia","Red Apple · Caramel · Cocoa","Medium"],
 ["House Espresso No.01","house-espresso","Espresso",520,"Brazil · Colombia","Dark Chocolate · Almond · Toffee","Medium-Dark"],
 ["Kenya Kirinyaga","kenya-kirinyaga","Limited Edition",850,"Kirinyaga, Kenya","Blackcurrant · Hibiscus · Citrus","Light"],
 ["Brazil Natural","brazil-natural","Whole Bean Coffee",480,"Cerrado, Brazil","Hazelnut · Milk Chocolate · Fig","Medium"],
 ["Essential Brew Kit","brew-kit","Coffee Accessories",1290,"X Coffee Lab Selection","Precision · Clarity · Ritual","—"]
 ] as const;
 for(const [name,slug,cat,price,origin,notes,roast] of items){
  const p=await db.product.upsert({where:{slug},update:{},create:{name,slug,categoryId:categoryMap.get(cat)!,description:`A considered selection from X Coffee Lab. ${notes}.`,price,imageUrl:`https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=85`,origin,tastingNotes:notes,roastLevel:roast,stockQuantity:20,status:ProductStatus.ACTIVE}});
  await db.productVariant.upsert({where:{sku:`${slug.toUpperCase()}-200G`},update:{},create:{productId:p.id,sku:`${slug.toUpperCase()}-200G`,weight:"200g",grindType:"Whole Bean",price,stockQuantity:20}});
 }
 const email=process.env.ADMIN_EMAIL,password=process.env.ADMIN_PASSWORD;
 if(email&&password){const passwordHash=await bcrypt.hash(password,12);await db.user.upsert({where:{email},update:{passwordHash,role:UserRole.ADMIN},create:{email,passwordHash,name:"X Coffee Lab Admin",role:UserRole.ADMIN}});}
}
main().finally(()=>db.$disconnect());
