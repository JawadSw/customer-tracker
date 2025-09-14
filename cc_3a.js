let customers = [
{name: "John Smith", email: "js1@gmail.com", purchases: "Sock, Shoe, Shirt"},
{name: "Roonil Wazlib", email: "rw2@gmail.com", purchases: "Broom, Helmet, Robe"},
{name: "Jayden Smith", email: "js2@gmail.com", purchases: "IPhone, Jeans, TV"},
]
customers.forEach(obj => console.log(`Name: ${obj.name}`));
customers.forEach(obj => console.log(obj));


let newObject = {
    name: "Jim Halpert", email: "jimh@gmail.com", purchases: "Pen, Stapler, Jello"
}
//Push
customers.push(newObject)
customers.forEach(obj => console.log(`Name: ${obj.name}`));
customers.forEach(obj => console.log(obj));
//Shift
customers.shift()

customers.forEach(obj => console.log(`Name: ${obj.name}`));
customers.forEach(obj => console.log(obj));

//Step 4: Update Customer Info

customers[0].email = "newemail@gmail.com" ;
customers[0].purchases = customers[0].purchases.split(", ")
customers[0].purchases.push("Sword");

//Step 5: Display Customer Information
customers.forEach(obj => console.log(`Name: ${obj.name}`)) ;
customers.forEach(obj => console.log(obj)) ;

customers.forEach(customer => {
  console.log(`Name: ${customer.name}`);
  console.log(`Email: ${customer.email}`);
  console.log(`Purchases: ${customer.purchases}`);
  console.log("----------");
});
