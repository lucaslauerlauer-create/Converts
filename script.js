// 💱 Cotações de moedas do dia
const USD = 5.37
const EUR = 6.26
const GBP = 7.17

// 🎯 Selecionando elementos da página
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// 🧹 Impede caracteres não numéricos no input, mas permite vírgula ou ponto
amount.addEventListener("input", () => {
  const hasCharactersRegex = /[^0-9.,]/g
  amount.value = amount.value.replace(hasCharactersRegex, "")
})

// 🎯 Quando o formulário for enviado:
form.onsubmit = (event) => {
  event.preventDefault() // impede reload da página

  if (!amount.value) {
    alert("Digite um valor para converter!")
    return
  }

  // Converte conforme a moeda selecionada
  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
  }
}

// 💡 Função principal de conversão
function convertCurrency(amount, price, symbol) {
  try {
    // calcula o total, aceitando vírgula ou ponto
    let total = Number(amount.replace(",", ".")) * price

    // mostra a cotação
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    // mostra o total convertido em real
    result.textContent = formatCurrencyBRL(total)

    // mostra o footer
    footer.classList.add("show-result")
  } catch (error) {
    console.log("Erro na conversão:", error)
    footer.classList.remove("show-result")
    alert("Não foi possível converter!")
  }
}

// 💰 Formata o valor para Real (R$)
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}
