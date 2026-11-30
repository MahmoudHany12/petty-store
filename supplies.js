var buff = document.getElementById("loop");

//for future upgrades, just store the database fetch results in this array to get all the cards
let buff1 = [
  {
    title: "Calcium Bone Chews",
    price: "Rs. 399/-",
    text: "Calcium-rich chew bones that support strong teeth and bones and keep your dog busy.",
    link: "https://www.amazon.in/Pedigree-Expert-Nutrition-Months-Onwards/dp/B077ND9486/ref=lp_22743259031_1_5",
    img: "dog.jpg",
  },
  {
    title: "Chunks in Gravy Pouches",
    price: "Rs. 899/-",
    text: "Tasty adult dog food chunks in gravy, packed in convenient 150 g pouches.",
    link: "https://www.amazon.in/Drools-Adult-Chicken-Chunks-Pouches/dp/B0895LGTBJ/ref=lp_22743259031_1_2",
    img: "dogthree.jpg",
  },
  {
    title: "Pedigree Pro Adult 3 kg",
    price: "Rs. 1,099/-",
    text: "Complete nutrition for adult small breeds, with support for dental health, skin and coat, and digestion.",
    link: "https://www.amazon.in/Pedigree-Expert-Nutrition-Months-Onwards/dp/B077ND9486/ref=lp_22743259031_1_5",
    img: "dogtwo.jpg",
  },
  {
    title: "Accessories Bundle",
    price: "Rs. 2,499/-",
    text: "Bowls, leashes, a collar, a carrier and a cozy bed for everyday comfort.",
    link: "https://www.amazon.in/Pedigree-Expert-Nutrition-Months-Onwards/dp/B077ND9486/ref=lp_22743259031_1_5",
    img: "supplies.jpg",
  },
];

buff1.forEach((ele) => {
  const card = document.createElement("div");
  card.className = "col-lg-6 mt-3 mt-lg-0";
  card.innerHTML = `  <div class="card">
            <img src="${ele.img}" class="card-img-top supply-img" alt="${ele.title}" />
            <div class="card-body">
              <h5 class="card-title">${ele.title}</h5>
              <p class="fw-bold text-primary mb-1">${ele.price}</p>
              <p class="card-text">
               ${ele.text}
              </p>
              <a
                href="${ele.link}" target="_blank" rel="noopener"
              >
                <button class="btn btn-primary">Shop Now!</button>
              </a>
            </div>
          </div>
      `;
  // add the card to the container
  buff.appendChild(card);
});
