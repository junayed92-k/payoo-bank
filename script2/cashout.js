document.getElementById("cashout-btn").addEventListener("click",
    function (event) {
       event.preventDefault();
       const accountNumber=document.getElementById("acount-number").
       value;


       const amount=getInputValueByID("cashout-amount");
       const pinNumber=getInputValueByID("cashout-pin");
       const mainBalance=getInnerTextByID("main-balance");

   if (amount>mainBalance) {
    alert("invalid amount")
    return
   }    


       if (accountNumber.length===11) {
         if (pinNumber===1234) {
             const sum = mainBalance - amount;
             setInnerTextByIDandValue("main-balance",sum)


             const container = document.getElementById
             ("transection-container");


             const p = document.createElement("p");
             p.innerText=`
             cashout ${amount} from this ${accountNumber} account
             `
             container.appendChild(p)


             
const div = document.createElement("div");

div.classList.add("bg-red-400")
div.innerHTML =`
<h1 class="text-yellow-300">ADDed Money form ${selectedBank} </h1>
<h3>${amount}</h3>
<p>account number: ${acount}</p>
`

container.appendChild(div)




         }
         else{
            alert("pin not valid")
         }

       }
       else {
         alert("accoun number not valid")
       }
    })