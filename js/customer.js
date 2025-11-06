customerList = [];

window.onload = loadTable;

function addCustomer() {
  
  let txtName = document.getElementById("txtName").value;
  let txtEmail = document.getElementById("txtEmail").value;
  let txtPhone = document.getElementById("txtPhone").value;
  console.log("Name   :" + txtName);
  console.log("Email  :" + txtEmail);
  console.log("Phone  :" + txtPhone);

  let customer = {
    name: txtName,
    email: txtEmail,
    phone: txtPhone,
  };
  
  console.log(customer);
  customerList.push(customer);
  console.log(customerList);

localStorage.setItem("customer",JSON.stringify(customerList));  


Swal.fire({
    title: "Bananaaa!!",
    text: "Added Successfully",
    imageUrl:"WhatsApp Image 2025-11-06 at 14.53.08_71435d04.jpg",
    imageWidth: 400,
    imageHeight: 300,
    
  });

  loadTable();


}
 
function loadTable() {
    let tblCusrtomers = document.getElementById("tblCustomerList");
    
    let body = `
                <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
        </tr>
    `;

    let localStorageItemList = localStorage.getItem("customer");
    console.log(JSON.parse(localStorageItemList));
    
    let locatCustomer = JSON.parse(localStorageItemList);

    locatCustomer.forEach(customer => {
        body += `
        <tr>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
        </tr>
        `
    })

    console.log(body);


    tblCusrtomers.innerHTML = body;
    txtName.value = "";
  txtEmail.value = "";
  txtPhone.value = "";


}
