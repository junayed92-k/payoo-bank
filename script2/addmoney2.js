document
.getElementById("add-money")
.addEventListener("click", function (event) {
    event.preventDefault();
    const amount = getInputValueByID("amount");
    const pin = getInputValueByID("pin");
    const acount=document.getElementById("acount-number").value;
    const mainBalane = getInnerTextByID("main-balance")   
    console.log(mainBalane)
    const selectedBank=document.getElementById("allBank").value;
    


    if (amount<0) {
      alert("bhai eita kono kotha positive number dite hobe")
      return;
    }

    if (acount.length===11) {
        if (pin===1234) {
          const sum=mainBalane+amount;
        //   document.getElementById("main-balance").innerText =
        //   sum;
        setInnerTextByIDandValue("main-balance",sum)


const container=document.getElementById("transection-container")
        const div = document.createElement("div");

   div.classList.add("bg-red-400")
        div.innerHTML =`
        <h1 class="text-yellow-300">ADDed Money form ${selectedBank} </h1>
        <h3>${amount}</h3>
        <p>account number: ${acount}</p>
        `

        container.appendChild(div)



        }
        else {
            console.log("pin tik nai")
        }

    }
    else {
        console.log("acount number tik nai")
    }
}) 