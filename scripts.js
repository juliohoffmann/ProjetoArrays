const list = document.querySelector("ul");

function showAll(products) {
  list.innerHTML = "";
  products.forEach((product) => {
    list.innerHTML += `
      <li>
        <img src="${product.image}" alt="${product.name}">
        <p>${product.name}</p>
        <p class="price">R$ ${product.price.toFixed(2)}</p>
      </li>
    `;
  });
}

function mapAllItems(products) {
  list.innerHTML = "";
  const mapped = products.map((product) => {
    return {
      ...product,
      price: product.price * 0.9 // exemplo: aplicar 10% de desconto
    };
  });

  mapped.forEach((product) => {
    list.innerHTML += `
      <li>
        <img src="${product.image}" alt="${product.name}">
        <p>${product.name} (com desconto)</p>
        <p class="price">R$ ${product.price.toFixed(2)}</p>
      </li>
    `;
  });
}

function itensFilter(products) {
  list.innerHTML = "";
  const veganItems = products.filter((product) => product.vegan);

  veganItems.forEach((product) => {
    list.innerHTML += `
      <li>
        <img src="${product.image}" alt="${product.name}">
        <p>${product.name} (Vegan)</p>
        <p class="price">R$ ${product.price.toFixed(2)}</p>
      </li>
    `;
  });
}

function priceSum(products) {
  list.innerHTML = "";
  const total = products.reduce((acc, product) => acc + product.price, 0);

  list.innerHTML = `
    <li>
      <p>Total dos produtos: </p>
      <p class="price">R$ ${total.toFixed(2)}</p>
    </li>
  `;
}
