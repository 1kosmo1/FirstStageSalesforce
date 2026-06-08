async function getProducts(){
    try{
        const data = await fetch('products.json')
            .then(response => response.json());

        return data.result.records;
    }
    catch(error){
        alert(error);
        return [];
    }
}

async function initForm(){
    const products = await getProducts();
    const select = document.getElementById('products');
    
    products.forEach(product => {
        const option = document.createElement('option');
        option.value = product.ProductCode;
        option.innerHTML = product.Name;
        select.appendChild(option);
    });
}

document.addEventListener("DOMContentLoaded",initForm);