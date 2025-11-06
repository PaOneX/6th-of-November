customerList = [];

function addCustomer(){

    let txtName = document.getElementById("txtName").value;
    let txtEmail = document.getElementById("txtEmail").value;
    let txtPhone = document.getElementById("txtPhone").value;
    console.log("Name   :"+txtName);
    console.log("Email  :"+txtEmail);
    console.log("Phone  :"+txtPhone);

    document.getElementById("lblName").innerText = `Name: ${txtName}`;
    document.getElementById("lblEmail").innerText = `Name: ${txtEmail}`;
    document.getElementById("lblPhone").innerText = `Name: ${txtPhone}`;


    let customer = {
        name: txtName,
        email: txtEmail,
        phone: txtPhone
    }

    console.log(customer);
    customerList.push(customer);
    console.log(customerList);

}