
const site_views = [".home_view", ".browse_view", ".singleprod_view", ".cart_view", ".category_view"]
cart = JSON.parse(localStorage.getItem("cart")) || []

document.addEventListener("DOMContentLoaded", function() {

    const url = "https://dummyjson.com/products?limit=100"

    fetch(url)
        .then((resp) => resp.json())
        .then( data => { main(data) } )
        .catch(error => console.error(error))


    const dialog = document.querySelector("dialog")
    const about_button = document.getElementById("about_button")

    about_button.addEventListener("click", openDialog)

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


    const home_button = document.querySelector("#home_button")
    home_button.addEventListener("click", displayHome)
    
    const browse_button = document.querySelector("#browse_button")
    browse_button.addEventListener("click", () => {
        displayBrowse(products)
    })

    const cart_button = document.querySelector("#cart")
    cart_button.addEventListener("click", () => {
        displayCart(products)}
    )

    const ship_speed = document.querySelector(".ship_speed")
    ship_speed.addEventListener("change", () => {
        displayCart(products)})

    const country_tax = document.querySelector(".country_tax")
    country_tax.addEventListener("change", () => {
        displayCart(products)})

    const checkout_button = document.getElementById('checkout_button')
    checkout_button.addEventListener("click", checkout)

   /*  console.log(products) */
}


function removeCategories()
{
    const category_cards = document.querySelectorAll(".category_card")

    for(let category_card of category_cards)
    {
        category_card.remove();
    }

}

function displayCategories(products)
{
    hideAllViews();
    removeCategories();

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

function displayHome()
{
    hideAllViews()

    const home_view = document.querySelector(".home_view")
    home_view.classList.remove("hidden")

}

function displayBrowse(products)
{
    hideAllViews()
    remnoveBrowseContent()

    const browse_view = document.querySelector(".browse_view")
    browse_view.classList.remove("hidden")

   /* const collapsible_headers = document.querySelectorAll(".collapsible-header")
    
    for(let collapsible_header of collapsible_headers)
    {
        collapsible_header.addEventListener("click", (e) => {
            const collapsible_content = document.querySelector(".collapsible-content")
            collapsible_content.classList.toggle('expanded')
        })
    } */

    const product_cards = document.querySelector(".product_cards")

    for(let product of products)
    {
        const div = document.createElement("div")
        const img = document.createElement("img")
        const h4 = document.createElement("h4")
        const h4_link = document.createElement("a")
        const p = document.createElement("p")
        const button = document.createElement("button")

        div.classList.add("product_card")

        img.src = product.images[0]
        h4.textContent = product.title
        p.textContent = `$${product.price}`
        button.textContent = "Add to Cart"
        h4_link.href = "#"
        h4_link.dataset.id = product.id
        button.dataset.id = product.id

        h4_link.addEventListener("click", function(e) {
            displaySingleProd(products, e.currentTarget.dataset.id)

        });

        button.addEventListener("click", function(e){
            addToCart(e.currentTarget.dataset.id, 1)
        })
     
        div.append(img)
        h4_link.append(h4)
        div.append(h4_link)
        div.append(p)
        div.append(button)
        product_cards.appendChild(div)


    }

    
}

function remnoveBrowseContent()
{
    const product_cards = document.querySelectorAll(".product_card")

    for(let product_card of product_cards)
    {
        product_card.remove()
    }
}

function displaySingleProd(products, prod_id)
{
    
    hideAllViews()
    removeSingleProduct()

    const singleprod_view = document.querySelector(".singleprod_view")
    singleprod_view.classList.remove("hidden")

    const product_img_div = document.querySelector(".product_img_div")
    const img = document.createElement("img")
    img.src = products[prod_id-1].images[0]
    product_img_div.appendChild(img)

    const product_details = document.querySelector(".product_details")

    const h1 = document.createElement("h1")
    h1.classList.add("prod_name")
    h1.textContent = products[prod_id-1].title

    const h4 = document.createElement("h4")
    h4.classList.add("prod_price")
    h4.textContent = `$${products[prod_id-1].price}`

    const p_sku = document.createElement("p")
    p_sku.classList.add("sku")
    p_sku.textContent = products[prod_id-1].sku

    const p_despcription = document.createElement("p")
    p_despcription.classList.add("prod_description")
    p_despcription.textContent = products[prod_id-1].description

    product_details.appendChild(h1)
    product_details.appendChild(h4)
    product_details.appendChild(p_sku)
    product_details.appendChild(p_despcription)

}

/* Researched ways of removing any # of elements from another DOM Element using 
https://stackoverflow.com/questions/3955229/remove-all-child-elements-of-a-dom-node-in-javascript 
and found that innerHTML = '' is the simplest, even though it might not be the best option. */

function removeSingleProduct()
{
   const product_img_div = document.querySelector(".product_img_div")
   product_img_div.innerHTML = ""

   const product_details = document.querySelector(".product_details")
   product_details.innerHTML = ''
}

function hideAllViews()
{
    for(let view of site_views)
    {
        const to_be_hidden = document.querySelector(view) 
        to_be_hidden.classList.add("hidden")
    }

}

function Cart_Item(id, quantity)
{
    this.id = id;
    this.quantity = quantity;
}

function addToCart(product_id, quantity)
{
    
    let found = false;

    for(let item of cart)
    {
        if(item.id == product_id)
        {
            found = true;
            item.quantity += quantity
            break;
        }

    }

    if(found == false)
    {
        
        let new_item = new Cart_Item(product_id,quantity)
        cart.push(new_item)
    }

    localStorage.setItem('cart',JSON.stringify(cart))
}

function displayCart(products)
{
    hideAllViews();
    removeCartContent();
    removeSummary();

    const cart_view = document.querySelector(".cart_view")
    cart_view.classList.remove("hidden")

    let merchandise = 0;
    let tax = 0;
    let shipping = 0;
    let total = 0;

    let ship_speed = document.querySelector(".ship_speed").value
    let destination = document.querySelector(".country_tax").value



    const cart_table = document.querySelector(".cart_table")
    for (let cart_item of cart)
    {
        const tr = document.createElement("tr")
        tr.classList.add("dynam_content")

        const button = document.createElement("button")
        button.classList.add("remove_item_button")
        const img = document.createElement("img")

        const button_td = document.createElement("td")
        const img_td = document.createElement("td")
        const title_td = document.createElement("td")
        const price_td = document.createElement("td")
        const quantity_td = document.createElement("td")
        const subtotal_td = document.createElement("td")

        button.textContent = "remove"
        img.src = products[cart_item.id-1].images[0]

        title_td.textContent = products[cart_item.id-1].title
        price_td.textContent = `$${products[cart_item.id-1].price}`
        quantity_td.textContent = cart_item.quantity
        subtotal = cart_item.quantity * Number(products[cart_item.id-1].price)
        subtotal_td.textContent = `$${subtotal}`
        merchandise += subtotal

        button_td.appendChild(button)
        img_td.appendChild(img)

        tr.appendChild(button_td)
        tr.appendChild(img_td)
        tr.appendChild(title_td)
        tr.appendChild(price_td)
        tr.appendChild(quantity_td)
        tr.appendChild(subtotal_td)

        cart_table.appendChild(tr)

    }

    const summary_dynam = document.querySelector(".summary_dynam")

    const merchandise_p = document.createElement("p")
    const shipping_p = document.createElement("p")
    const tax_p = document.createElement("p")
    const total_p = document.createElement("strong")


    if(merchandise > 500)
    {
        shipping_p.textContent = `$0`
        shipping = 0;
    }

    if(destination == "Canada")
    {
        tax = merchandise * 0.05

        if(ship_speed == "Standard")
        {
            shipping = 10
        }
        else if(ship_speed == "Express")
        {
            shipping = 25
        }
        else 
        {
            shipping = 35
        }
    }
    else if(destination == "US")
    {
       
        if(ship_speed == "Standard")
        {
            shipping = 15
        }
        else if(ship_speed == "Express")
        {
            shipping = 25
        }
        else 
        {
            shipping = 50
        }
    }
    else 
    {
       
        if(ship_speed == "Standard")
        {
            shipping = 20
        }
        else if(ship_speed == "Express")
        {
            shipping = 30
        }
        else 
        {
            shipping = 50
        }
    }

    if(merchandise > 500)
    {
       shipping = 0
    }

    total = merchandise + tax + shipping

    merchandise_p.textContent =`$${merchandise.toFixed(2)}`
    shipping_p.textContent = `$${shipping.toFixed(2)}`
    tax_p.textContent = `$${tax.toFixed(2)}`
    total_p.textContent = `$${total.toFixed(2)}`

    summary_dynam.appendChild(merchandise_p)
    summary_dynam.appendChild(shipping_p)
    summary_dynam.appendChild(tax_p)
    summary_dynam.appendChild(total_p)

}

function removeCartContent()
{
    table_rows = document.querySelectorAll(".dynam_content")

    for(table_row of table_rows){
        table_row.remove();
    }


}

function removeSummary()
{
    const summary_dynam = document.querySelector(".summary_dynam")
    summary_dynam.innerHTML = ''
   
   
}

function checkout() /* You need to refresh the page to show an empty cart, wasnt able to get it fully working */
{
    cart = []
    localStorage.setItem('cart',JSON.stringify(cart))
}