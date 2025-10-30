let products={
        1: { name: "OFF-THE-SHOULDER TOP", brand: "Versace", price: 999, rating: 4, image: "/images/women4.avif", description: "Stylish off-shoulder top, perfect for casual outings." },
  2: { name: "DRAPED ASYMMETRIC TOP", brand: "H&M", price: 1999, rating: 4, image: "/images/women3.avif", description: "Asymmetric draped top with a modern, chic look." },
  3: { name: "REGULAR FIT OXFORD SHIRT", brand: "Burberry", price: 1099, rating: 4, image: "/images/men1.webp", description: "Classic oxford shirt for smart and casual occasions." },
  4: { name: "ZIP-TOP SWEATSHIRT", brand: "H&M", price: 2099, rating: 4, image: "/images/men2.webp", description: "Soft sweatshirt with a zip top design and comfy fit." },
  5: { name: "LIP OIL", brand: "H&M", price: 499, rating: 4, image: "/images/cosmetics6.jpg", description: "Moisturizing lip oil for shiny and hydrated lips." },
  6: { name: "FLARED-SKIRT DRESS", brand: "H&M", price: 1399, rating: 4, image: "/images/girl1.webp", description: "Beautiful flared skirt dress with a flowy design." },
  7: { name: "FORMAL TROUSERS", brand: "LOUIS PHILIPPE", price: 1655, rating: 4, image: "/images/men4.avif", description: "Flat front trousers for a sleek formal look." },
  8: { name: "ONE SHOULDER TOP", brand: "H&M", price: 1799, rating: 4, image: "/images/crop1.avif", description: "Trendy one shoulder top with premium fabric." },
  9: { name: "SOLID FORMAL TROUSERS", brand: "LOUIS PHILIPPE", price: 1799, rating: 4, image: "/images/men5.avif", description: "Stylish and comfortable solid formal trousers." },
  10:{ name: "PRINTED T-SHIRT", brand: "H&M", price: 399, rating: 4, image: "/images/men3.webp", description: "Casual printed t-shirt for a relaxed weekend look." },
  11:{ name: "TULLE DRESS", brand: "H&M", price: 699, rating: 4, image: "/images/girl2.webp", description: "Soft tulle dress with a fairy-tale style." },
  12:{ name: "PLEATED TROUSERS", brand: "H&M", price: 2299, rating: 4, image: "/images/ladypant.webp", description: "Loose-fit pleated trousers made for comfort." },
  13:{ name: "TULLE SKIRT DRESS", brand: "H&M", price: 1199, rating: 4, image: "/images/girl3.webp", description: "Elegant tulle skirt dress for special occasions." },
  14:{ name: "VOLUME MASCARA", brand: "H&M", price: 839, rating: 4, image: "/images/cos7.avif", description: "Mascara that adds volume and length to lashes." },
  15:{ name: "LIP-GLOSS BASIC BABE", brand: "H&M", price: 89, rating: 4, image: "/images/cos8.avif", description: "Glossy lip tint that keeps lips hydrated all day." },
  16:{ name: "RUBY TOUCH EDP", brand: "H&M", price: 1299, rating: 4, image: "/images/cos10.avif", description: "Elegant and long-lasting Eau De Parfum scent." },
  17:{ name: "COATED AND BELTED JACKET", brand: "H&M", price: 5999, rating: 4, image: "/images/women11 (1).avif", description: "Stylish coated jacket with a matching belt." },
  18:{ name: "REGULAR FIT SINGLE-BREASTED JACKET", brand: "H&M", price: 6999, rating: 4, image: "/images/men11 (2).avif", description: " Regular fit for comfortable wear and a classic silhouette." }
};

   let selectedproduct=null;
   let selectedsize=null;


      let productcard=document.querySelectorAll(".product-card");

      let modalimage=document.querySelector("#modalimage");
      let modalname=document.querySelector("#modalname");
      let modalbrand=document.querySelector("#modalbrand");
      let modalrating=document.querySelector("#modalrating");
      let modalprice=document.querySelector("#modalprice");
      let modaldescription=document.querySelector("#modaldescription");

      const sizeselection=document.querySelector(".size-btn").parentElement.parentElement;
      const nosizeproducts=[5,6,11,13,14,15,16];
      

      const modal=new bootstrap.Modal(document.querySelector("#productmodal"))
      

      

      productcard.forEach((card)=>{
        card.addEventListener("click",()=>{
          const id=card.getAttribute("data-id");
          const product=products[id];
          selectedproduct=product;
          selectedsize=null;


          modalimage.src=product.image;
          modalname.textContent=product.name;
          modalbrand.textContent=product.brand;
          modalrating.innerHTML="★".repeat(product.rating)+"☆".repeat(5-product.rating);
          modalprice.textContent=`₹${product.price}`;
          modaldescription.textContent=product.description;

          if(nosizeproducts.includes(Number(id))){
            sizeselection.style.display="none";

          }else{
            sizeselection.style.display="block";
          }

          document.querySelectorAll(".size-btn").forEach(btn=>btn.classList.remove("active"));
          document.querySelector("#size-alert").classList.add("d-none")

          const modal=new bootstrap.Modal(document.querySelector("#productmodal"));
          document.querySelectorAll('.modal.show').forEach(m => {
          const instance = bootstrap.Modal.getInstance(m);
          if (instance) instance.hide();
        });


        modal.show();


        });
      });

      document.querySelectorAll(".size-btn").forEach(btn=>{
        btn.addEventListener("click",()=>{
            document.querySelectorAll(".size-btn").forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            selectedsize=btn.getAttribute("data-size");
            document.querySelector("#size-alert").classList.add("d-none");
        });
      });


      document.querySelector("#addtocart").addEventListener("click",()=>{
        if(!selectedsize){
            document.querySelector("#size-alert").classList.remove("d-none");
            return;
        
        }
        if(selectedproduct){
            let cart=JSON.parse(localStorage.getItem("cart"))||[];
            cart.push({...selectedproduct,size:selectedsize});
            localStorage.setItem("cart",JSON.stringify(cart));
            console.log("cart updated:",cart);
            alert(`${selectedproduct.name}(Size:${selectedsize})added to cart`)
        }
        
      });


      document.querySelector("#addwishlist").addEventListener("click",()=>{
        if(!selectedsize){
            document.querySelector("#size-alert").classList.remove("d-none");
            return;
        
        }
        if(selectedproduct){
            let wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];
            wishlist.push({...selectedproduct,size:selectedsize});
            localStorage.setItem("wishlist",JSON.stringify(wishlist));
            console.log("wishlist updated:",wishlist);
            alert(`${selectedproduct.name}(Size:${selectedsize})added to wishlist`)
        
        }
      });


      document.getElementById('ladieslink').addEventListener('click', function (e) {
        e.preventDefault();
        const ladiesModal = new bootstrap.Modal(document.getElementById('ladiesModal'));
        ladiesModal.show();
      });



      document.getElementById('menlink').addEventListener('click', function (e) {
        e.preventDefault();
        const menModal = new bootstrap.Modal(document.getElementById('menModal'));
        menModal.show();
      });



      document.getElementById('beautylink').addEventListener('click', function (e) {
        e.preventDefault();
        const beautyModal = new bootstrap.Modal(document.getElementById('beautyModal'));
        beautyModal.show();
      });



      document.getElementById('kidslink').addEventListener('click', function (e) {
        e.preventDefault();
        const kidsModal = new bootstrap.Modal(document.getElementById('kidsModal'));
        kidsModal.show();
      });


// search icon
      
  const searchIcon = document.getElementById("searchicon");
  const searchContainer = document.getElementById("searchContainer");
  const searchBar = document.getElementById("searchBar");

  
  searchIcon.addEventListener("click", () => {
    searchContainer.classList.toggle("show");

    if (searchContainer.classList.contains("show")) {
      searchContainer.style.display = "block";
      searchBar.focus();
    } else {
      searchBar.value = "";
      filterProducts(""); 
      setTimeout(() => (searchContainer.style.display = "none"), 200);
    }
  });

 
  searchBar.addEventListener("input", () => {
    const query = searchBar.value.toLowerCase().trim();
    filterProducts(query);
  });

  
  function filterProducts(query) {
    const cards = document.querySelectorAll(".product-card");

    let anyVisible = false;
    cards.forEach(card => {
      const name = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
      const brand = card.querySelector(".text-muted")?.textContent.toLowerCase() || "";
      const col = card.closest(".col") || card.parentElement;

      if (name.includes(query) || brand.includes(query)) {
        col.style.display = "block";
        anyVisible = true;
      } else {
        col.style.display = "none";
      }
    });

    
    let noResultMsg = document.getElementById("noResultMsg");
    if (!anyVisible) {
      if (!noResultMsg) {
        noResultMsg = document.createElement("p");
        noResultMsg.id = "noResultMsg";
        noResultMsg.className = "text-center text-muted mt-3";
        noResultMsg.textContent = "No products found 😕";
        document.querySelector(".product-section")?.appendChild(noResultMsg);
      }
    } else if (noResultMsg) {
      noResultMsg.remove();
    }
  }








      




