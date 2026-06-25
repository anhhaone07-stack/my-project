function addItem(name, price, description, linkproduct, image){
// tạo khung chứa container-item
    const item = document.createElement("div");
    item.setAttribute("class", "container-item");
    // tạo khung chứa container-image và container-infor

    // container-image
    const containerImage = document.createElement("div");
    containerImage.setAttribute("class", "container-image");

    //  tạo 1 ảnh
    const imageProduct = document.createElement("img");
    imageProduct.setAttribute("src", image); //truyền tham số image
    imageProduct.setAttribute("alt",name);
    imageProduct.setAttribute("style", "width: 100%; max-width: 150px;");
    // chèn đối tượng ảnh vào khung chứa ảnh
    containerImage.appendChild(imageProduct);

    //tạo khung chứa container-infor
    const containerInfo = document.createElement("div");
    containerInfo.setAttribute("class", "container-info");

    //tạo 4 child
    const nameProduct = document.createElement("p");
    nameProduct.innerHTML = name;

    const priceProduct = document.createElement("p");
    priceProduct.innerHTML = price;

    const descProduct = document.createElement("p");
    descProduct.innerHTML = description ;

    const linkProduct = document.createElement("a");
    linkProduct.innerHTML = "xem chi tiết";
    linkProduct.setAttribute("href", linkproduct);

    //thêm con vào khung chứa info
    containerInfo.appendChild(nameProduct);
    containerInfo.appendChild(priceProduct);
    containerInfo.appendChild(descProduct);
    containerInfo.appendChild(linkProduct);

    //thêm khung ảnh vào item
    item.appendChild(containerImage);

    // đưa khung chứa vào item
    item.appendChild(containerInfo)

    //đưa khug chứa container-product-list vào container
    document.getElementById('container-product-list').appendChild(item);


}

function inBCC(so) {
    let kq = `<h3>Bảng cửu chương ${so}</h3>`;

    for (let i = 1; i <= 10; i++) {
        kq += `${so} x ${i} = ${so * i}<br>`;
    }

    document.getElementById("result").innerHTML = kq;
}


function addItem(name, price, desc, image, link) {
    document.getElementById("product-list").innerHTML += `
        <div class="product-item">

            <div class="product-image">
                <img src="${image}" alt="${name}">
            </div>

            <div class="product-info">
                <h3>${name}</h3>

                <p class="price">${price}</p>

                <p class="desc">${desc}</p>

                <a href="${link}" class="btn-detail">
                    Xem chi tiết
                </a>
            </div>

        </div>
    `;
}