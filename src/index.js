import restaurantImgSrc from "./images/restaurant.png";
import milkImgSrc from "./images/milkshake.png";
import pancakesImgSrc from "./images/pancakes.png";
import aboutImg1Src from "./images/aboutImg1.png";
import aboutImg2Src from "./images/aboutImg2.png";
import "./styles.css";

let createMenuItem = (name, cost, description, menuType) => {
    let item = document.createElement("div");
    document.querySelector(`.${menuType}`).appendChild(item);
    let nameEl = document.createElement("h1");
    nameEl.textContent = name;
    let costEl = document.createElement("h2");
    costEl.textContent = `£${cost}`;
    let descEl = document.createElement("p");
    descEl.textContent = description;

    item.className = "item";

    item.append(nameEl, costEl, descEl);

}

let createSectionTitle = (title, className) => {
    let sectionTitle = document.createElement("h1");
    sectionTitle.textContent = title;
    document.querySelector(`.${className}`).appendChild(sectionTitle)
}

let loadFoodContent = (page) => {
    let breakfast = document.createElement("div");
    breakfast.className = "breakfast";
    let burgers = document.createElement("div");
    burgers.className = "burgers";
    let desserts = document.createElement("div");
    desserts.className = "desserts";
    page.append(breakfast, burgers, desserts);

    createSectionTitle("All Day Breakfast", "breakfast");
    createSectionTitle("Burgers & Sandwiches", "burgers");
    createSectionTitle("Desserts", "desserts");

    let foodItems = [
        {
            name: "Classic Eggs & Bacon",
            price: 9.99,
            description: "Two farm-fresh eggs any style, crispy bacon, hash browns, and toast.",
            menu: "breakfast"
        },
        {
            name: "Pancake Stack",
            price: 8.49,
            description: "Three fluffy pancakes served with whipped butter and warm maple syrup.",
            menu: "breakfast"
        },
        {
            name: "Western Omelet",
            price: 11.49,
            description: "Three eggs loaded with ham, onions, peppers, and melted cheddar cheese.",
            menu: "breakfast"
        },
        {
            name: "All-American Cheeseburger",
            price: 12.49,
            description: "Juicy beef patty, American cheese, lettuce, tomato, and house sauce on a toasted bun.",
            menu: "burgers"
        },
        {
            name: "Bacon Double Burger",
            price: 14.99,
            description: "Two beef patties, crispy bacon, cheddar cheese, and smoky BBQ sauce.",
            menu: "burgers"
        },
        {
            name: "Classic Club Sandwich",
            price: 11.99,
            description: "Turkey, bacon, lettuce, tomato, and mayo stacked on toasted white bread.",
            menu: "burgers"
        },

        {
            name: "Slice of Apple Pie",
            price: 5.49,
            description: "Classic apple pie with a flaky crust, served warm.",
            menu: "desserts"
        },

        {
            name: "Banana Split",
            price: 7.99,
            description: "Three scoops of ice cream topped with banana, chocolate syrup, and whipped cream.",
            menu: "desserts"
        }
    ]

    foodItems.forEach(item => {
        createMenuItem(item.name, item.price, item.description, item.menu);
    });
}

let loadHomePage = () => {
    const content = document.getElementById("content");

    const content1 = document.createElement("div");
    content1.className = "content1";
  
    const content2 = document.createElement("div");
    content2.className = "content2";
  
    const content3 = document.createElement("div");
    content3.className = "content3";
  
    content.append(content1, content2, content3);

    let restaurantImg = document.createElement("img");
    restaurantImg.src = restaurantImgSrc;
    document.querySelector(".content1").appendChild(restaurantImg);

    let milkImg = document.createElement("img");
    milkImg.src = milkImgSrc;
    document.querySelector(".content2").appendChild(milkImg);

    let homeText = document.createElement("div");
    homeText.className = "homeText";
    document.querySelector(".content2").appendChild(homeText);
    let homeH1 = document.createElement("h1");
    homeH1.textContent = "Welcome Home"
    let homeH2 = document.createElement("h2");
    homeH2.textContent = "Pull up a booth and stay awhile. At Swmpus, we're serving up classic American comfort with a side of good company.";
    let homeP = document.createElement("p");
    homeP.textContent = "For generations, diners have been the heart of the neighborhood — a place where early mornings start with fresh coffee, afternoons slow down over burgers and fries, and late nights end with pie and conversation. Every recipe we serve is inspired by the timeless flavors that made American diners a second home for so many.";

    homeText.append(homeH1, homeH2, homeP);

    let swmpusText = document.createElement("div");
    swmpusText.className = "swmpusText";
    document.querySelector(".content3").appendChild(swmpusText);
    let swmpusH1 = document.createElement("h1");
    swmpusH1.textContent = "Swmpus";
    let swmpusH2 = document.createElement("h2");
    swmpusH2.textContent = `'Hearty'`;
    let swmpusH3 = document.createElement("h3");
    swmpusH3.textContent = "{noun}";
    let swmpusP = document.createElement("p");
    swmpusP.textContent = "A Welsh term meaning: substantial";

    swmpusText.append(swmpusH1, swmpusH2, swmpusH3, swmpusP);

    let pancakesImg = document.createElement("img");
    pancakesImg.src = pancakesImgSrc;
    document.querySelector(".content3").appendChild(pancakesImg);
}

let loadMenuPage = () => {
    let menuPage = document.createElement("div");
    menuPage.className = "menuPage";
    document.getElementById("content").appendChild(menuPage);

    let menuHeader = document.createElement("div");
    menuHeader.className = "menuHeader";
    menuPage.appendChild(menuHeader);

    let menuTitle = document.createElement("h1");
    menuTitle.textContent = "Menu";
    let menuNav = document.createElement("div");
    menuNav.className = "menuNav";
    menuHeader.append(menuTitle, menuNav);

    let foodBtn = document.createElement("button");
    foodBtn.className = "active";
    foodBtn.textContent = "Food";
    let drinksBtn = document.createElement("button");
    drinksBtn.className = "inactive";
    drinksBtn.textContent = "Drinks";
    menuNav.append(foodBtn, drinksBtn)

    let menuContent = document.createElement("div");
    menuContent.className = "menuContent";
    menuPage.appendChild(menuContent);

    loadFoodContent(menuContent);

    drinksBtn.addEventListener("click", () => {
        menuContent.innerHTML = "";
        foodBtn.classList.remove("active");
        drinksBtn.classList.add("active");

        let hotDrinks = document.createElement("div");
        hotDrinks.className = "hotDrinks";
        let milkshakes = document.createElement("div");
        milkshakes.className = "milkshakes";
        let cocktails = document.createElement("div");
        cocktails.className = "cocktails";

        menuContent.append(hotDrinks, milkshakes, cocktails);

        createSectionTitle("Hot Drinks", "hotDrinks");
        createSectionTitle("Milkshakes", "milkshakes");
        createSectionTitle("House Cocktails", "cocktails");

        let drinksItems = [
            {
                name: "Fresh Brewed Coffee",
                price: 2.99,
                description: "Bottomless cup of our house roast.",
                menu: "hotDrinks"
            },
            {
                name: "Hot Chocolate",
                price: 3.49,
                description: "Rich cocoa topped with whipped cream.",
                menu: "hotDrinks"
            },
            {
                name: "Tea", 
                price: 2.79,
                description: "Black, green, or herbal.",
                menu: "hotDrinks"
            },
            {
                name: "Classic Vanilla",
                price: 6.99,
                description: "Creamy vanilla ice cream blended to perfection.",
                menu: "milkshakes"
            },
            {
                name: "Cookies & Cream",
                price: 7.99,
                description: "Vanilla ice cream mixed with crushed chocolate cookies.",
                menu: "milkshakes"
            },
            {
                name: "Strawberry Dream",
                price: 7.49,
                description: "Made with real strawberries.",
                menu: "milkshakes"
            },
            {
                name: "The Jukebox Mule",
                price: 10.99,
                description: "Vodka, ginger beer, fresh lime, served ice cold.",
                menu: "cocktails"
            },
            {
                name: "Classic Diner Old Fashioned",
                price: 12.49,
                description: "Bourbon, bitters, orange peel, and cherry.",
                menu: "cocktails"
            },
            {
                name: "Neon Lights Margarita",
                price: 11.99,
                description: "Tequila, triple sec, fresh lime, salted rim.",
                menu: "cocktails"
            }
        ]

        drinksItems.forEach(item => {
            createMenuItem(item.name, item.price, item.description, item.menu);
        });

    })

    foodBtn.addEventListener("click", () => {
        menuContent.innerHTML = "";
        foodBtn.classList.add("active");
        drinksBtn.classList.remove("active");
        loadFoodContent(menuContent);
    })

}



let createDOMContent = (DOMName, type, className, appendType, append) => {
    DOMName = document.createElement(`${type}`);
    DOMName.classList = `${className}`;
    if(appendType === "id") {
        return document.getElementById(`${append}`).appendChild(DOMName);
    } else {
        return document.querySelector(`.${append}`).appendChild(DOMName);
    }
}

let loadAboutPage = () => {
    createDOMContent("aboutHeader", "div", "aboutHeader", "id", "content");
    let aboutTitle = createDOMContent("aboutTitle", "h1", "aboutTitle", "class", "aboutHeader");
    aboutTitle.textContent = "ABOUT US";
    
    createDOMContent("aboutContent1", "div", "aboutContent1", "id", "content");
    let aboutImg1 = createDOMContent("aboutImg1", "img","aboutImg1", "class", "aboutContent1");
    let aboutImg2 = createDOMContent("aboutImg2", "img", "aboutImg2", "class",  "aboutContent1");
    aboutImg1.src = aboutImg1Src;
    aboutImg2.src = aboutImg2Src;
    
    createDOMContent("aboutContent2", "div", "aboutContent2", "id", "content");
    createDOMContent("ourStory", "div", "ourStory", "class", "aboutContent2");
    createDOMContent("ourValues", "div", "ourValues", "class", "aboutContent2");
    let ourStoryTitle = createDOMContent("ourStoryTitle", "h1", "ourStoryTitle", "class", "ourStory");
    ourStoryTitle.textContent = "Our Story";
    let ourStoryContent = createDOMContent("ourStoryContent", "p", "ourStoryContent", "class", "ourStory");
    ourStoryContent.textContent = "Founded in 1978, Swmpus has been a local favorite for over four decades. What started as a small family-run diner has grown into a beloved spot where friends and families gather for hearty meals and warm memories. We take pride in serving classic American fare with a Welsh twist, made with love and tradition.";
    let ourValuesTitle = createDOMContent("ourValuesTitle", "h1", "ourValuesTitle", "class", "ourValues");
    ourValuesTitle.textContent = "Our Values";
    let ourValuesContent = createDOMContent("ourValuesContent", "div", "ourValuesContent", "class", "ourValues");
    ourValuesContent.textContent = "At Swmpus, we believe in:";
    createDOMContent("valuesList", "ul", "valuesList", "class", "ourValuesContent");
    let li1 = createDOMContent("li1", "li", "li1", "class", "valuesList");
    li1.textContent = "Great Food Made Right";
    let li2 = createDOMContent("li2", "li", "li2", "class", "valuesList");
    li2.textContent = "Friendly Faces & Honest Service";
    let li3 = createDOMContent("li3", "li", "li3", "class", "valuesList");
    li3.textContent = "A Welcoming Space for All";

    createDOMContent("aboutContent3", "div", "aboutContent3", "id", "content");
    createDOMContent("ourKitchen", "div", "ourKitchen", "class", "aboutContent3");
    createDOMContent("ourComm", "div", "ourComm", "class", "aboutContent3");
    let ourKitchenTitle = createDOMContent("ourKitchenTitle", "h1", "ourKitchenTitle", "class", "ourKitchen");
    ourKitchenTitle.textContent = "Our Kitchen";
    let ourCommTitle = createDOMContent("ourCommTitle", "h1", "ourCommTitle", "class", "ourComm");
    ourCommTitle.textContent = "Our Community";
    let ourKitchenContent = createDOMContent("ourKitchenContent", "p", "ourKitchenContent", "class", "ourKitchen");
    ourKitchenContent.textContent = "We use only the freshest ingredients to bring you the comfort food you love. From our sizzling breakfasts to our mouth-watering burgers and homemade pies, every dish is crafted with care and served with pride.";
    let ourCommContent = createDOMContent("ourCommContent", "p", "ourCommContent", "class", "ourComm");
    ourCommContent.textContent = "We're proud to be part of the neighborhood. Swmpus supports local events and charities because we believe in giving back to the community that has given us so much."
    
    createDOMContent("aboutFooter", "div", "aboutFooter", "id", "content");
}

let homeBtn = document.querySelector(".home");
let menuBtn = document.querySelector(".menu");
let aboutBtn = document.querySelector(".about");

homeBtn.addEventListener("click", () => {
    document.getElementById("content").innerHTML = "";
    loadHomePage();
})

menuBtn.addEventListener("click", () => {
    document.getElementById("content").innerHTML = "";
    loadMenuPage();
})

aboutBtn.addEventListener("click", () => {
    document.getElementById("content").innerHTML = "";
    loadAboutPage();
})

loadHomePage();