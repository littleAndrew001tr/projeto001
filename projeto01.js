// COTAÇAO DAS MOEDAS DO DIA 
const USD = 5.44
const EURO = 6.19
const GBP = 7.24

// obetendo os elementos do formulario 
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const total = document.getElementById("result")

// manipulando o input  amount para recebe somente numeros .
amount.addEventListener("input" , () => {
const hasCharactersRegex= /\D+/g    
amount.value = amount.value.replace(hasCharactersRegex , )
})

// capiturando  o evento de submit (enviar) do formulario 
form.onsubmit = (event) => {
event.preventDefault()

  switch (currency.value){
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
    case "EURO":
      convertCurrency(amount.value, EURO, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
  }
}

function convertCurrency(amount, price, symbol) {
  try {
    // Exibindo a cotação da moeda selecionada
   description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
    
   // calcula o resultado
    let total = amount * price
    //FORMATA O VALOR :
    total = formatCurrencyBRL(total).replace("R$" , "")
    
    //exibir o resultado total .
    result.textContent = `${total} Reais`
    // Aplica a classe que exibe o footer para mostrar o resultado
    footer.classList.add("show-result");
  } catch (error) {
    console.log(error);
  }
}
//formata a moeda em real brasileiro 
function formatCurrencyBRL(value) {
  //converte para numero para ultiliza o oLocaleString para formata no padrao BRL.
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}