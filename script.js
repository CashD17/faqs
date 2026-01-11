const circle = document.querySelector(".plus")

console.log(circle)

const text1 = document.querySelector(".p1")



circle.addEventListener("click", () => {
    text1.classList.toggle("closed")
    box.style.height = "500px"
    box.style.transition = "0.3s"

    if (circle.src.includes("icon-plus")) {
        circle.src = "icon-minus.svg"
    } else {
        circle.src = "icon-plus.svg"
        box.style.height = "440px"
    }
})


const plus2 = document.querySelector(".plus2")

console.log(plus2)

const txt = document.querySelector(".p2")

console.log(txt)

const box = document.querySelector(".d2")

console.log(box)

plus2.addEventListener("click", () => {
    txt.style.display = "block"
    txt.style.paddingBottom = "20px"
    box.style.height = "500px"
    text1.style.display ="none"
    text1.style.transition = "0.3s"
    
    if (plus2.src.includes("icon-plus")) {
        plus2.src = "icon-minus.svg"
    } else {
        plus2.src = "icon-plus.svg"
    }
})

