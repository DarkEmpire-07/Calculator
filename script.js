let string = ""

let buttons = document.querySelectorAll(".btn")
let display = document.querySelector("input")
let btn1 = document.querySelector(".btn-X")
console.log(btn1)
console.log(buttons)


Array.from(buttons).forEach((button) => {
    button.addEventListener("click", () => {
        // console.log(button.innerHTML)
        let b1 = button.innerHTML
        console.log(b1)

        if (b1 == "=") {
            string = eval(string)
            display.value = string
            string = string.toString()
            console.log(typeof (string))
            display.style.color="green"

        }


        else if (b1 == "C") {


display.style.color="black"
            string.toString()
            string = string.slice(0, ((string.length) - 1))

            // console.log(string)
            display.value = string
        }

        else if (b1 == "AC") {
            display.style.color="black"
            string = ""
            display.value = string
        }



        else {

display.style.color="black"

            string = string + button.innerHTML
            console.log(string)
            display.value = string

        }





    })

})