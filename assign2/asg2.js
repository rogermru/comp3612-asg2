

document.addEventListener("DOMContentLoaded", function() {

    const url = "https://dummyjson.com/products?limit=100"

    fetch(url)
        .then((resp) => resp.json())
        .then( data => { main(data) } )
        .catch(error => console.error(error))


    const nav_buttons = document.querySelectorAll(".nav_button");

    /* for (let btn of nav_buttons) {
        btn.addEventListener("mouseover", () => {
            btn.style.backgroundColor = "#415297";
        });
    } */ 

    const dialog = document.querySelector("dialog")
    const about_button = document.getElementById("about_button")

    about_button.addEventListener("click", openDialog)

    /*dialog.addEventListener("click", (e) => {
        if(e.target === dialog)
        {
            dialog.close()
        }
    });*/

    function openDialog()
    {
        const close_dialog = document.querySelector(".dialog_close")
        close_dialog.addEventListener("click", () =>{
            dialog.close()
        })
        dialog.showModal();
    }
});

function main(data)
{
    /*console.log(data) */

    const products = data.products

    const category_button = document.querySelector("#category_button")
    category_button.addEventListener("click", () => {
        displayCategories(products)});




   /*  console.log(products) */
}

function displayCategories(products)
{
    document.querySelector(".category_view").classList.remove("hidden")
    
    last_item = products[0]
    const category_cards = document.querySelector(".category_cards")

    for(product of products)
    {
        if(last_item.category != product.category)
        {
            const div = document.createElement("div")
            div.className = "category_card"
            const img = document.createElement("img")
            img.src = product.images[0]
            const h4 = document.createElement("h4")
            h4.textContent = product.category
            const button = document.createElement("button")
            button.id = "explore_button"
            button.textContent = "Explore"

            div.appendChild(img)
            div.appendChild(h4)
            div.appendChild(button)
            category_cards.append(div)

        }
        last_item = product

    }

}


/*function getCategories(product_data)
{
    const categories = product_data.map(product => product.category)

    return categories;
} */