// FIND OUR WEBSITE ELEMENTS

const homepage = document.getElementById("homepage");
const chapter1 = document.getElementById("chapter1");
const startButton = document.getElementById("start");

const guesses = document.querySelectorAll(".guess");
const feedback = document.getElementById("feedback");


// OUR BUSINESS COSTS IN CENTS

const sellingPrice = 3999;
const productionCost = 2295;
const shippingCost = 1249;

const remaining = sellingPrice - productionCost - shippingCost;


// START THE EXPERIENCE

startButton.addEventListener("click", function () {

    homepage.hidden = true;
    chapter1.hidden = false;

    window.scrollTo(0, 0);

});


// CHECK THE PLAYER'S ANSWER

guesses.forEach(function (button) {

    button.addEventListener("click", function () {

        const answer = Math.round(
            Number(button.dataset.value) * 100
        );

        guesses.forEach(function (option) {
            option.classList.remove("correct", "wrong");
        });

        if (answer === remaining) {

            button.classList.add("correct");
            document.getElementById("continueBtn").hidden = false;

            feedback.textContent =
                "Exactly! Only $4.55 remains. And we haven't even paid for advertising yet.";

        } else {

            button.classList.add("wrong");

            feedback.textContent =
                "Too optimistic! Remember, someone has to pay for that free shipping. Try again.";

        }    });

});
        // ===========================
// CHAPTER 02
// ===========================

const chapter2 = document.getElementById("chapter2");

const continueBtn = document.getElementById("continueBtn");

const balanceDisplay = document.getElementById("balance");
const moneyFill = document.getElementById("moneyFill");
const percentage = document.getElementById("percentage");

const manufacturingBtn = document.getElementById("manufacturing");
const shippingBtn = document.getElementById("shipping");
const advertisingBtn = document.getElementById("advertising");

const explanation = document.getElementById("explanation");
const realityCheck = document.getElementById("realityCheck");
const retryBtn = document.getElementById("retry");

let currentBalance = sellingPrice;

const advertisingCost = 500;


// OPEN CHAPTER TWO

continueBtn.addEventListener("click", function () {

    chapter1.hidden = true;
    chapter2.hidden = false;

    window.scrollTo(0, 0);

});


// FORMAT MONEY

function formatMoney(cents) {

    const amount = (Math.abs(cents) / 100).toFixed(2);

    return cents < 0 ? "-$" + amount : "$" + amount;

}


// ANIMATED MONEY COUNTER

function animateBalance(start, end, finished) {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion ? 0 : 900;

    const startTime = performance.now();

    function update(time) {

        const progress = duration === 0
            ? 1
            : Math.min(Math.max((time - startTime) / duration, 0), 1);

        const value = Math.round(
            start + (end - start) * progress
        );

        balanceDisplay.textContent = formatMoney(value);

        balanceDisplay.classList.toggle("negative", value < 0);

        if (progress < 1) {

            requestAnimationFrame(update);

        } else {

            finished();

        }

    }

    requestAnimationFrame(update);

}


// DEDUCT AN EXPENSE

function deductExpense(cost, finished) {

    const previousBalance = currentBalance;

    currentBalance -= cost;

    const percent = (currentBalance / sellingPrice) * 100;

    moneyFill.style.width = Math.max(0, percent) + "%";

    if (percent < 20) {

        moneyFill.style.background = "var(--red)";

    } else if (percent < 50) {

        moneyFill.style.background = "var(--yellow)";

    }

    percentage.textContent = currentBalance < 0
        ? "You've spent more than you earned."
        : percent.toFixed(1) + "% remaining";

    animateBalance(previousBalance, currentBalance, finished);

}


// EXPENSE 01 — MANUFACTURING

manufacturingBtn.addEventListener("click", function () {

    manufacturingBtn.disabled = true;

    manufacturingBtn.classList.add("revealed");

    document.getElementById("cost1").textContent = "-$22.95";

    explanation.textContent =
        "Before you earn anything, someone has to make the product. Manufacturing alone takes nearly 57% of your revenue.";

    deductExpense(productionCost, function () {

        shippingBtn.disabled = false;

        document.getElementById("cost2").textContent = "Reveal →";

    });

});


// EXPENSE 02 — SHIPPING

shippingBtn.addEventListener("click", function () {

    shippingBtn.disabled = true;

    shippingBtn.classList.add("revealed");

    document.getElementById("cost2").textContent = "-$12.49";

    explanation.textContent =
        "Free shipping is free for your customer. You're paying for it. Only $4.55 remains before other expenses.";

    deductExpense(shippingCost, function () {

        advertisingBtn.disabled = false;

        document.getElementById("cost3").textContent = "Reveal →";

    });

});


// EXPENSE 03 — ADVERTISING

advertisingBtn.addEventListener("click", function () {

    advertisingBtn.disabled = true;

    advertisingBtn.classList.add("revealed");

    document.getElementById("cost3").textContent = "-$5.00";

    explanation.textContent =
        "Imagine spending $5 on advertising to acquire this customer. Your entire remaining margin has disappeared.";

    deductExpense(advertisingCost, function () {

        realityCheck.hidden = false;

        realityCheck.scrollIntoView({
            behavior: "auto",
            block: "nearest"
        });

    });

});


// RESTART THE SIMULATION

retryBtn.addEventListener("click", function () {

    currentBalance = sellingPrice;

    balanceDisplay.textContent = formatMoney(sellingPrice);

    balanceDisplay.classList.remove("negative");

    moneyFill.style.width = "100%";
    moneyFill.style.background = "var(--green)";

    percentage.textContent = "100% remaining";

    manufacturingBtn.disabled = false;
    shippingBtn.disabled = true;
    advertisingBtn.disabled = true;

    manufacturingBtn.classList.remove("revealed");
    shippingBtn.classList.remove("revealed");
    advertisingBtn.classList.remove("revealed");

    document.getElementById("cost1").textContent = "Reveal →";
    document.getElementById("cost2").textContent = "Locked";
    document.getElementById("cost3").textContent = "Locked";

    explanation.textContent =
        "Click manufacturing to reveal your first expense.";

    realityCheck.hidden = true;

    window.scrollTo(0, 0);

});

// ===========================
// CHAPTER 03
// ===========================

const chapter3 = document.getElementById("chapter3");
const rescueBtn = document.getElementById("rescueBtn");

const priceSlider = document.getElementById("priceSlider");
const shippingSlider = document.getElementById("shippingSlider");
const adSlider = document.getElementById("adSlider");

const priceValue = document.getElementById("priceValue");
const shippingValue = document.getElementById("shippingValue");
const adValue = document.getElementById("adValue");

const customerTotal = document.getElementById("customerTotal");
const totalCost = document.getElementById("totalCost");
const liveProfit = document.getElementById("liveProfit");

const businessStatus = document.getElementById("businessStatus");
const missionComplete = document.getElementById("missionComplete");
const resetSimulator = document.getElementById("resetSimulator");


// OPEN CHAPTER THREE

rescueBtn.addEventListener("click", function () {

    chapter2.hidden = true;
    chapter3.hidden = false;

    window.scrollTo(0, 0);

    updateSimulator();

});


// FINANCIAL CALCULATIONS

function updateSimulator() {

    const price = Number(priceSlider.value);

    const shippingCharge = Number(shippingSlider.value);

    const advertising = Number(adSlider.value);


    // CALCULATE REVENUE AND COSTS

    const revenue = price + shippingCharge;

    const expenses = productionCost
        + shippingCost
        + advertising;

    const profit = revenue - expenses;


    // UPDATE SLIDER LABELS

    priceValue.textContent = formatMoney(price);

    shippingValue.textContent = formatMoney(shippingCharge);

    adValue.textContent = formatMoney(advertising);


    // UPDATE DASHBOARD

    customerTotal.textContent = formatMoney(revenue);

    totalCost.textContent = formatMoney(expenses);

    liveProfit.textContent = formatMoney(profit);


    // CHANGE PROFIT COLOUR

    if (profit < 0) {

        liveProfit.style.color = "#B52D21";

    } else {

        liveProfit.style.color = "var(--green)";

    }


    // CHECK THE MISSION

    const success = profit >= 500 && revenue < 4500;

    missionComplete.hidden = !success;


    if (success) {

        businessStatus.textContent =
            "Mission complete! You're profitable.";

        businessStatus.style.color = "var(--green)";

    } else if (revenue >= 4500) {

        businessStatus.textContent =
            "Your customer is paying too much! Stay below $45.";

        businessStatus.style.color = "#B52D21";

    } else if (profit < 0) {

        businessStatus.textContent =
            "You're losing money on every order!";

        businessStatus.style.color = "#B52D21";

    } else if (profit === 0) {

        businessStatus.textContent =
            "You've broken even. No profit, no loss.";

        businessStatus.style.color = "var(--ink)";

    } else {

        businessStatus.textContent =
            "You're profitable, but can you reach $5?";

        businessStatus.style.color = "var(--ink)";

    }

}


// UPDATE WHILE MOVING SLIDERS

priceSlider.addEventListener("input", updateSimulator);

shippingSlider.addEventListener("input", updateSimulator);

adSlider.addEventListener("input", updateSimulator);


// RESET BUSINESS

resetSimulator.addEventListener("click", function () {

    priceSlider.value = 3999;

    shippingSlider.value = 0;

    adSlider.value = 500;

    updateSimulator();

});
// ===========================
// CHAPTER 04
// ===========================

const chapter4 = document.getElementById("chapter4");

const pricingBtn = document.getElementById("pricingBtn");
const marketplace = document.getElementById("marketplace");

const marketPrice = document.getElementById("marketPrice");
const marketPriceValue = document.getElementById("marketPriceValue");

const buyerCount = document.getElementById("buyerCount");
const unitsSold = document.getElementById("unitsSold");
const unitProfit = document.getElementById("unitProfit");
const marketProfit = document.getElementById("marketProfit");

const marketAdvice = document.getElementById("marketAdvice");
const pricingSuccess = document.getElementById("pricingSuccess");
const resetMarket = document.getElementById("resetMarket");


// CREATE 100 CUSTOMERS

const customers = [];

for (let i = 0; i < 100; i++) {

    const customer = document.createElement("div");

    customer.classList.add("customer");

    marketplace.appendChild(customer);

    customers.push(customer);

}


// OPEN CHAPTER FOUR

pricingBtn.addEventListener("click", function () {

    chapter3.hidden = true;
    chapter4.hidden = false;

    window.scrollTo(0, 0);

    updateMarket();

});


// SIMULATE CUSTOMER DEMAND

function updateMarket() {

    const price = Number(marketPrice.value);

    const priceInDollars = price / 100;

    // Every extra dollar reduces demand
    // by five customers in this fictional market.

    const demand = Math.round(
        80 - (priceInDollars - 39.99) * 5
    );

    const buyers = Math.max(
        0,
        Math.min(100, demand)
    );


    // CALCULATE PROFIT

    const profitPerSale =
        price - productionCost - shippingCost;

    const totalProfit = profitPerSale * buyers;


    // UPDATE THE CUSTOMER GRID

    customers.forEach(function (customer, index) {

        customer.classList.toggle(
            "lost",
            index >= buyers
        );

    });


    // UPDATE THE DASHBOARD

    marketPriceValue.textContent = formatMoney(price);

    buyerCount.textContent = buyers;

    unitsSold.textContent = buyers;

    unitProfit.textContent = formatMoney(profitPerSale);

    marketProfit.textContent = formatMoney(totalProfit);


    // UPDATE COLOURS

    unitProfit.style.color =
        profitPerSale < 0 ? "#B52D21" : "var(--green)";

    marketProfit.style.color =
        totalProfit < 0 ? "#B52D21" : "var(--green)";


    // MISSION AND FEEDBACK

    const won = totalProfit >= 50000;

    pricingSuccess.hidden = !won;


    if (buyers === 0) {

        marketAdvice.textContent =
            "You've priced yourself out of the market!";

        marketAdvice.style.color = "#B52D21";

    } else if (profitPerSale < 0) {

        marketAdvice.textContent =
            "Everyone loves your prices. Your bank account doesn't.";

        marketAdvice.style.color = "#B52D21";

    } else if (won) {

        marketAdvice.textContent =
            "Excellent! Can you squeeze out even more profit?";

        marketAdvice.style.color = "var(--green)";

    } else if (buyers > 60) {

        marketAdvice.textContent =
            "Strong demand! What happens if you raise your price?";

        marketAdvice.style.color = "var(--ink)";

    } else {

        marketAdvice.textContent =
            "You're losing customers. Try lowering your price.";

        marketAdvice.style.color = "var(--ink)";

    }

}


// LIVE MARKET UPDATES

marketPrice.addEventListener("input", updateMarket);


// RESET MARKET

resetMarket.addEventListener("click", function () {

    marketPrice.value = 3999;

    updateMarket();

});
// ===========================
// CHAPTER 05 — SURVIVAL
// ===========================

const chapter5 = document.getElementById("chapter5");

const survivalBtn = document.getElementById("survivalBtn");

const gameCash = document.getElementById("gameCash");
const gameRevenue = document.getElementById("gameRevenue");
const gameProfit = document.getElementById("gameProfit");
const gameSales = document.getElementById("gameSales");

const gameDay = document.getElementById("gameDay");
const gameRound = document.getElementById("gameRound");
const dayProgress = document.getElementById("dayProgress");

const roundResult = document.getElementById("roundResult");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");

const restartGame = document.getElementById("restartGame");

const decisionButtons = document.querySelectorAll("#gameChoices .decision");


// OUR BUSINESS DATAbusiness.daysCompleted = 15;

    const business = {

    cash: 10000,
    revenue: 0,
    profit: 0,
    sales: 0,
    daysCompleted: 0,
    round: 1,
    price: 0,

    manufacturing: 2295,
    defectChance: 0,
    refunds: 0,
    supplier: "Original"

};




// OPEN THE GAME

survivalBtn.addEventListener("click", function () {

    chapter4.hidden = true;
    chapter5.hidden = false;

    updateBusiness();

    window.scrollTo(0, 0);

});


// UPDATE THE DASHBOARD

function updateBusiness() {

    gameCash.textContent = formatMoney(business.cash);

    gameRevenue.textContent = formatMoney(business.revenue);

    gameProfit.textContent = formatMoney(business.profit);

    gameSales.textContent = business.sales;

    gameDay.textContent =
        "DAY " + String(Math.max(1, business.daysCompleted))
        .padStart(2, "0") + " / 30";

    gameRound.textContent =
        "ROUND " + String(business.round)
        .padStart(2, "0") + " / 06";

    dayProgress.style.width =
        (business.daysCompleted / 30 * 100) + "%";

    gameProfit.style.color =
        business.profit < 0 ? "#B52D21" : "var(--green)";

}


// RECORD SALES

function recordSales(price, quantity) {

    const revenue = price * quantity;

    const expenses =
        (productionCost + shippingCost) * quantity;

    const profit = revenue - expenses;

    business.cash += profit;

    business.revenue += revenue;

    business.profit += profit;

    business.sales += quantity;

    return profit;

}


// FIRST ROUND

function launchBusiness(price, buyers, selectedButton) {

    if (business.daysCompleted !== 0) {
        return;
    }

    business.price = price;

    const earned = recordSales(price, buyers);

    business.daysCompleted = 5;

    decisionButtons.forEach(function (button) {

        button.disabled = true;

    });

    selectedButton.classList.add("selected");

    resultTitle.textContent = "Your first five days!";

    resultText.textContent =
        "You sold " + buyers +
        " tote bags at " + formatMoney(price) +
        " each, generating " + formatMoney(earned) +
        " in profit.";

    roundResult.hidden = false;

    updateBusiness();

    roundResult.scrollIntoView({
        block: "nearest"
    });

}


// AFFORDABLE STRATEGY

document.getElementById("budgetChoice")
.addEventListener("click", function () {

    launchBusiness(3999, 8, this);

});


// BALANCED STRATEGY

document.getElementById("standardChoice")
.addEventListener("click", function () {

    launchBusiness(4499, 6, this);

});


// PREMIUM STRATEGY

document.getElementById("premiumChoice")
.addEventListener("click", function () {

    launchBusiness(4999, 3, this);

});


// RESTART GAME

restartGame.addEventListener("click", function () {

    business.cash = 10000;
    business.revenue = 0;
    business.profit = 0;
    business.sales = 0;
    business.daysCompleted = 0;
    business.round = 1;
    business.price = 0;

    roundResult.hidden = true;

    decisionButtons.forEach(function (button) {

        button.disabled = false;

        button.classList.remove("selected");

    });

    updateBusiness();

    window.scrollTo(0, 0);

});
// ===========================
// ROUND 02 — MARKETING
// ===========================

const nextRoundBtn = document.getElementById("nextRoundBtn");

const scenarioTitle = document.getElementById("scenarioTitle");

const scenarioText = document.getElementById("scenarioText");

const scenarioLabel = document.getElementById("scenarioLabel");

const gameChoices = document.getElementById("gameChoices");

const marketingChoices = document.getElementById("marketingChoices");

const marketingButtons = document.querySelectorAll(
    "#marketingChoices .decision"
);


// OPEN ROUND TWO

nextRoundBtn.addEventListener("click", function () {

    if (business.daysCompleted !== 5) {
        return;
    }

    business.round = 2;

    scenarioLabel.textContent = "DAYS 06–10";

    scenarioTitle.textContent = "Go viral?";

    scenarioText.textContent =
        "Your first customers have arrived, but growth is slowing. How much will you invest in getting your brand noticed?";

    gameChoices.hidden = true;

    marketingChoices.hidden = false;

    roundResult.hidden = true;

    updateBusiness();

    gameDay.textContent = "DAY 06 / 30";

    window.scrollTo(0, 0);

});


// MARKETING SIMULATION

function marketingDecision(cost, audience, selectedButton) {

    if (business.round !== 2 || business.daysCompleted !== 5) {
        return;
    }

    let conversionRate;

    if (business.price === 3999) {

        conversionRate = 0.8;

    } else if (business.price === 4499) {

        conversionRate = 0.6;

    } else {

        conversionRate = 0.3;

    }


    const buyers = Math.round(audience * conversionRate);

    const salesProfit = recordSales(
        business.price,
        buyers
    );


    // DEDUCT MARKETING EXPENSES

    business.cash -= cost;

    business.profit -= cost;

    const roundProfit = salesProfit - cost;

    business.daysCompleted = 10;


    // LOCK DECISIONS

    marketingButtons.forEach(function (button) {

        button.disabled = true;

    });

    selectedButton.classList.add("selected");


    // SHOW RESULTS

    roundResult.hidden = false;

    nextRoundBtn.hidden = true;
    influencerBtn.hidden = false;

    roundResult.classList.remove(
        "profit",
        "loss",
        "neutral"
    );


    if (roundProfit > 0) {

        resultTitle.textContent = "Marketing paid off!";

        roundResult.classList.add("profit");

    } else if (roundProfit < 0) {

        resultTitle.textContent = "An expensive lesson.";

        roundResult.classList.add("loss");

    } else {

        resultTitle.textContent = "You broke even.";

        roundResult.classList.add("neutral");

    }


    resultText.textContent =
        "You spent " + formatMoney(cost) +
        " on marketing and attracted " +
        buyers + " new customers. Your net result for these five days was " +
        formatMoney(roundProfit) + ".";


    updateBusiness();

    roundResult.scrollIntoView({
        block: "nearest"
    });

}


// ORGANIC CONTENT

document.getElementById("organicChoice")
.addEventListener("click", function () {

    marketingDecision(0, 3, this);

});


// TARGETED ADVERTISING

document.getElementById("targetedChoice")
.addEventListener("click", function () {

    marketingDecision(1500, 8, this);

});


// AGGRESSIVE ADVERTISING

document.getElementById("aggressiveChoice")
.addEventListener("click", function () {

    marketingDecision(4000, 12, this);

});


// RESTORE ROUND ONE WHEN RESTARTING

restartGame.addEventListener("click", function () {

    scenarioLabel.textContent = "YOUR FIRST DECISION";

    scenarioTitle.textContent = "Launch Day.";

    scenarioText.textContent =
        "Your brand is ready. Your designs are finished. Ten potential customers are waiting. How much will you charge for your tote bag?";

    gameChoices.hidden = false;

    marketingChoices.hidden = true;
    

    nextRoundBtn.hidden = false;

    nextRoundBtn.textContent = "Continue to Day 06 →";

    roundResult.classList.remove(
        "profit",
        "loss",
        "neutral"
    );

    marketingButtons.forEach(function (button) {

        button.disabled = false;

        button.classList.remove("selected");

    });

});
// ===========================
// ROUND 03 — THE INFLUENCER
// ===========================

const influencerBtn =
    document.getElementById("influencerBtn");

const influencerChoices =
    document.getElementById("influencerChoices");

const influencerButtons =
    document.querySelectorAll("#influencerChoices .decision");


// OPEN ROUND THREE

influencerBtn.addEventListener("click", function () {

    if (business.daysCompleted !== 10) {
        return;
    }

    business.round = 3;

    scenarioLabel.textContent = "DAYS 11–15";

    scenarioTitle.textContent = "You've got a DM.";

    scenarioText.textContent =
        "An influencer with 31,000 followers wants to promote your brand. Is the exposure worth the investment?";

    marketingChoices.hidden = true;

    influencerChoices.hidden = false;

    roundResult.hidden = true;

    influencerBtn.hidden = true;

    updateBusiness();

    gameDay.textContent = "DAY 11 / 30";

    window.scrollTo(0, 0);

});


// RANDOM NUMBER GENERATOR

function randomNumber(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


// INFLUENCER BUSINESS DECISION

function influencerDecision(cost, minBuyers, maxBuyers, button) {

    if (business.round !== 3 ||
        business.daysCompleted !== 10) {
        return;
    }

    const buyers = randomNumber(minBuyers, maxBuyers);

    const salesProfit = recordSales(
        business.price,
        buyers
    );

    business.cash -= cost;

    business.profit -= cost;

    const roundProfit = salesProfit - cost;

    business.daysCompleted = 15;
    supplierBtn.hidden = false;


    // LOCK THE BUTTONS

    influencerButtons.forEach(function (choice) {

        choice.disabled = true;

    });

    button.classList.add("selected");


    // DISPLAY THE OUTCOME

    roundResult.hidden = false;

    roundResult.classList.remove(
        "profit",
        "loss",
        "neutral"
    );


    if (roundProfit > 0) {

        resultTitle.textContent =
            cost === 0
            ? "Organic growth!"
            : "The collaboration paid off!";

        roundResult.classList.add("profit");

    } else if (roundProfit < 0) {

        resultTitle.textContent =
            "Followers don't pay the bills.";

        roundResult.classList.add("loss");

    } else {

        resultTitle.textContent =
            "You broke even.";

        roundResult.classList.add("neutral");

    }


    resultText.textContent =
        "You spent " + formatMoney(cost) +
        " and received " + buyers +
        " orders. Your net result was " +
        formatMoney(roundProfit) +
        ". Marketing involves uncertainty. A large audience doesn't guarantee sales.";


    updateBusiness();

    roundResult.scrollIntoView({
        block: "nearest"
    });

}


// ACCEPT THE OFFER

document.getElementById("acceptInfluencer")
.addEventListener("click", function () {

    influencerDecision(3500, 0, 12, this);

});


// NEGOTIATE THE OFFER

document.getElementById("negotiateInfluencer")
.addEventListener("click", function () {

    influencerDecision(1500, 1, 7, this);

});


// DECLINE THE OFFER

document.getElementById("declineInfluencer")
.addEventListener("click", function () {

    influencerDecision(0, 0, 3, this);

});


// RESET ROUND THREE

restartGame.addEventListener("click", function () {

    influencerBtn.hidden = true;

    influencerChoices.hidden = true;

    influencerButtons.forEach(function (button) {

        button.disabled = false;

        button.classList.remove("selected");

    });

});
// ===========================
// ROUND 04 — SUPPLIER CRISIS
// ===========================

const supplierBtn =
    document.getElementById("supplierBtn");

const supplierChoices =
    document.getElementById("supplierChoices");

const supplierButtons =
    document.querySelectorAll("#supplierChoices .decision");


// OPEN ROUND FOUR

supplierBtn.addEventListener("click", function () {

    if (business.daysCompleted !== 15) {
        return;
    }

    business.round = 4;

    scenarioLabel.textContent = "DAYS 16–20";

    scenarioTitle.textContent = "Bad news.";

    scenarioText.textContent =
        "Your supplier has just sent you an email. Your next decision will affect the rest of the month.";

    influencerChoices.hidden = true;

    supplierChoices.hidden = false;

    roundResult.hidden = true;

    supplierBtn.hidden = true;

    updateBusiness();

    gameDay.textContent = "DAY 16 / 30";

    window.scrollTo(0, 0);

});


// RECORD SALES WITH POSSIBLE REFUNDS

function processOrders(quantity) {

    let defectiveOrders = 0;

    for (let i = 0; i < quantity; i++) {

        if (Math.random() < business.defectChance) {

            defectiveOrders++;

        }

    }

    const successfulOrders =
        quantity - defectiveOrders;

    const revenue =
        successfulOrders * business.price;

    const costs =
        quantity * (business.manufacturing + shippingCost);

    const profit = revenue - costs;

    business.cash += profit;

    business.revenue += revenue;

    business.profit += profit;

    business.sales += successfulOrders;

    business.refunds += defectiveOrders;

    return {

        profit: profit,
        refunds: defectiveOrders,
        completed: successfulOrders

    };

}


// SUPPLIER DECISION

function supplierDecision(choice, button) {

    if (business.round !== 4 ||
        business.daysCompleted !== 15) {
        return;
    }

    let buyers;
    let message;

    // ORIGINAL DEMAND BASED ON LAUNCH PRICE

    const normalDemand =
        business.price === 3999 ? 8 :
        business.price === 4499 ? 6 : 3;


    // OPTION A — ABSORB THE COST

    if (choice === "absorb") {

        business.manufacturing = 2795;

        buyers = normalDemand;

        message =
            "You protected your customers from the price increase, but sacrificed $5 of margin per order.";

    }


    // OPTION B — RAISE PRICES

    if (choice === "raise") {

        business.manufacturing = 2795;

        business.price += 500;

        buyers = Math.max(1, normalDemand - 2);

        message =
            "You protected your margin, but higher prices reduced customer demand.";

    }


    // OPTION C — SWITCH SUPPLIERS

    if (choice === "switch") {

        business.manufacturing = 2095;

        business.defectChance = 0.20;

        business.supplier = "Budget";

        buyers = normalDemand;

        message =
            "You secured cheaper production, but introduced a quality risk for every future order.";

    }


    // PROCESS SALES

    const outcome = processOrders(buyers);

    business.daysCompleted = 20;
    
    priceWarBtn.hidden = false;


    // LOCK BUTTONS

    supplierButtons.forEach(function (option) {

        option.disabled = true;

    });

    button.classList.add("selected");


    // SHOW OUTCOME

    roundResult.hidden = false;

    roundResult.classList.remove(
        "profit",
        "loss",
        "neutral"
    );

    if (outcome.profit > 0) {

        resultTitle.textContent =
            "You survived the crisis!";

        roundResult.classList.add("profit");

    } else if (outcome.profit < 0) {

        resultTitle.textContent =
            "That was an expensive decision.";

        roundResult.classList.add("loss");

    } else {

        resultTitle.textContent =
            "You broke even.";

        roundResult.classList.add("neutral");

    }


    resultText.textContent =
        message +
        " Orders received: " + buyers +
        ". Refunds: " + outcome.refunds +
        ". Completed sales: " + outcome.completed +
        ". Round profit: " + formatMoney(outcome.profit) +
        ". Your new production cost is " +
        formatMoney(business.manufacturing) +
        " per unit.";


    updateBusiness();

    roundResult.scrollIntoView({
        block: "nearest"
    });

}


// ABSORB THE COST

document.getElementById("absorbCost")
.addEventListener("click", function () {

    supplierDecision("absorb", this);

});


// RAISE PRICES

document.getElementById("raisePrice")
.addEventListener("click", function () {

    supplierDecision("raise", this);

});


// SWITCH SUPPLIERS

document.getElementById("switchSupplier")
.addEventListener("click", function () {

    supplierDecision("switch", this);

});


// RESET ROUND FOUR

restartGame.addEventListener("click", function () {

    business.manufacturing = 2295;

    business.defectChance = 0;

    business.refunds = 0;

    business.supplier = "Original";

    supplierBtn.hidden = true;

    supplierChoices.hidden = true;

    supplierButtons.forEach(function (button) {

        button.disabled = false;

        button.classList.remove("selected");

    });

});
// ===========================
// ROUND 05 — PRICE WAR
// ===========================

const priceWarBtn =
    document.getElementById("priceWarBtn");

const priceWarChoices =
    document.getElementById("priceWarChoices");

const priceWarButtons =
    document.querySelectorAll("#priceWarChoices .decision");

const yourCurrentPrice =
    document.getElementById("yourCurrentPrice");


// OPEN ROUND FIVE

priceWarBtn.addEventListener("click", function () {

    if (business.daysCompleted !== 20) {
        return;
    }

    business.round = 5;

    scenarioLabel.textContent = "DAYS 21–25";

    scenarioTitle.textContent = "The Price War.";

    scenarioText.textContent =
        "A competitor is threatening your business. How will you convince customers to choose you?";

    yourCurrentPrice.textContent =
        formatMoney(business.price);

    supplierChoices.hidden = true;

    priceWarChoices.hidden = false;

    roundResult.hidden = true;

    priceWarBtn.hidden = true;

    updateBusiness();

    gameDay.textContent = "DAY 21 / 30";

    window.scrollTo(0, 0);

});


// PLAYER DECISION

function priceWarDecision(choice, button) {

    if (business.round !== 5 ||
        business.daysCompleted !== 20) {
        return;
    }

    let buyers;
    let investment;
    let message;


    // OPTION A — PRICE COMPETITION

    if (choice === "match") {

        business.price = 3499;

        buyers = 10;

        investment = 0;

        message =
            "You matched your competitor's price and attracted more customers. But can your margins survive?";

    }


    // OPTION B — BRAND DIFFERENTIATION

    if (choice === "brand") {

        buyers = randomNumber(5, 9);

        investment = 2000;

        message =
            "You invested in storytelling and explained what makes your products unique.";

    }


    // OPTION C — LIMITED EDITION

    if (choice === "limited") {

        business.price += 1000;

        buyers = randomNumber(2, 6);

        investment = 1500;

        message =
            "You created exclusivity and increased your price. Fewer customers purchased, but each successful sale earned a higher margin.";

    }


    // PROCESS ORDERS

    const outcome = processOrders(buyers);


    // DEDUCT CAMPAIGN EXPENSES

    business.cash -= investment;

    business.profit -= investment;

    const roundProfit = outcome.profit - investment;

    business.daysCompleted = 25;
    finalRoundBtn.hidden = false;


    // REMEMBER THE STRATEGY

    business.strategy = choice;


    // LOCK DECISIONS

    priceWarButtons.forEach(function (option) {

        option.disabled = true;

    });

    button.classList.add("selected");


    // DISPLAY RESULTS

    roundResult.hidden = false;

    roundResult.classList.remove(
        "profit",
        "loss",
        "neutral"
    );


    if (roundProfit > 0) {

        resultTitle.textContent =
            "You survived the competition!";

        roundResult.classList.add("profit");

    } else if (roundProfit < 0) {

        resultTitle.textContent =
            "The price war hurt.";

        roundResult.classList.add("loss");

    } else {

        resultTitle.textContent =
            "You held your ground.";

        roundResult.classList.add("neutral");

    }


    resultText.textContent =
        message +
        " Orders received: " + buyers +
        ". Refunds: " + outcome.refunds +
        ". Campaign cost: " + formatMoney(investment) +
        ". Round profit: " + formatMoney(roundProfit) +
        ". Current selling price: " +
        formatMoney(business.price) + ".";


    updateBusiness();

    roundResult.scrollIntoView({
        block: "nearest"
    });

}


// MATCH COMPETITOR

document.getElementById("matchPrice")
.addEventListener("click", function () {

    priceWarDecision("match", this);

});


// DEFEND BRAND

document.getElementById("defendBrand")
.addEventListener("click", function () {

    priceWarDecision("brand", this);

});


// LIMITED EDITION

document.getElementById("limitedEdition")
.addEventListener("click", function () {

    priceWarDecision("limited", this);

});


// RESET ROUND FIVE

restartGame.addEventListener("click", function () {

    business.strategy = "";

    priceWarBtn.hidden = true;

    priceWarChoices.hidden = true;

    priceWarButtons.forEach(function (button) {

        button.disabled = false;

        button.classList.remove("selected");

    });

});
// ===========================
// ROUND 06 — FINAL GAMBLE
// ===========================

const finalRoundBtn =
    document.getElementById("finalRoundBtn");

const finalChoices =
    document.getElementById("finalChoices");

const finalButtons =
    document.querySelectorAll("#finalChoices .decision");

const cashWarning =
    document.getElementById("cashWarning");

const reportBtn =
    document.getElementById("reportBtn");

const founderReport =
    document.getElementById("founderReport");


// OPEN FINAL ROUND

finalRoundBtn.addEventListener("click", function () {

    if (business.daysCompleted !== 25) {
        return;
    }

    business.round = 6;

    scenarioLabel.textContent = "DAYS 26–30";

    scenarioTitle.textContent = "The Final Gamble.";

    scenarioText.textContent =
        "An unexpected opportunity has arrived. Can your business afford to take it?";

    priceWarChoices.hidden = true;

    finalChoices.hidden = false;

    roundResult.hidden = true;

    finalRoundBtn.hidden = true;

    updateBusiness();

    gameDay.textContent = "DAY 26 / 30";

    window.scrollTo(0, 0);

});


// FINAL DECISION

function finalDecision(quantity, button) {

    if (business.round !== 6 ||
        business.daysCompleted !== 25) {
        return;
    }

    let outcome;
    let message;

    cashWarning.textContent = "";


    // WHOLESALE ORDERS

    if (quantity > 0) {

        const wholesalePrice = 3800;

        const deposit =
            wholesalePrice * quantity * 0.5;

        const productionExpenses =
            (business.manufacturing + shippingCost)
            * quantity;

        const cashRequired =
            productionExpenses - deposit;


        // CHECK AVAILABLE CASH

        if (business.cash < cashRequired) {

            cashWarning.textContent =
                "Insufficient cash! You need " +
                formatMoney(cashRequired) +
                " after the deposit, but you only have " +
                formatMoney(business.cash) +
                ". Try a smaller order or continue retail.";

            return;

        }


        const originalPrice = business.price;

        business.price = wholesalePrice;

        outcome = processOrders(quantity);

        business.price = originalPrice;

        message =
            "You accepted a wholesale contract for " +
            quantity + " products.";


    } else {

        // CONTINUE RETAIL

        const buyers = randomNumber(2, 7);

        outcome = processOrders(buyers);

        message =
            "You declined the wholesale offer and continued selling directly to customers.";

    }


    business.daysCompleted = 30;


    // LOCK THE FINAL DECISION

    finalButtons.forEach(function (option) {

        option.disabled = true;

    });

    button.classList.add("selected");


    // DISPLAY FINAL RESULTS

    roundResult.hidden = false;

    roundResult.classList.remove(
        "profit",
        "loss",
        "neutral"
    );


    if (outcome.profit > 0) {

        resultTitle.textContent =
            "A profitable finish!";

        roundResult.classList.add("profit");

    } else if (outcome.profit < 0) {

        resultTitle.textContent =
            "A difficult ending.";

        roundResult.classList.add("loss");

    } else {

        resultTitle.textContent =
            "An even finish.";

        roundResult.classList.add("neutral");

    }


    resultText.textContent =
        message +
        " Completed sales: " + outcome.completed +
        ". Refunds: " + outcome.refunds +
        ". Final round profit: " +
        formatMoney(outcome.profit) +
        ". Your 30-day journey is complete.";


    reportBtn.hidden = false;

    updateBusiness();

    roundResult.scrollIntoView({
        block: "nearest"
    });

}


// ACCEPT 20 ORDERS

document.getElementById("fullOrder")
.addEventListener("click", function () {

    finalDecision(20, this);

});


// ACCEPT 10 ORDERS

document.getElementById("halfOrder")
.addEventListener("click", function () {

    finalDecision(10, this);

});


// CONTINUE RETAIL

document.getElementById("retailOrder")
.addEventListener("click", function () {

    finalDecision(0, this);

});
// ===========================
// PERSONALISED FOUNDER REPORT
// ===========================

function generateReport() {

    const expenses =
        business.revenue - business.profit;

    const margin =
        business.revenue > 0
        ? (business.profit / business.revenue) * 100
        : 0;


    // FOUNDER RATING

    let rating;

    if (business.cash < 0) {

        rating = "Bankrupt";

    } else if (business.cash < 10000) {

        rating = "Struggling Founder";

    } else if (business.cash < 15000) {

        rating = "The Survivor";

    } else if (business.cash < 25000) {

        rating = "Profitable Founder";

    } else {

        rating = "Business Mastermind";

    }


    // IDENTIFY BUSINESS STRATEGY

    let strategy;

    if (business.strategy === "match") {

        strategy = "Price Competition";

    } else if (business.strategy === "brand") {

        strategy = "Brand Storytelling";

    } else if (business.strategy === "limited") {

        strategy = "Premium Positioning";

    } else {

        strategy = "Independent";

    }


    // PERSONALISED BUSINESS LESSON

    let lesson;

    if (business.profit < 0) {

        lesson =
            "Your revenue didn't cover your expenses. Review your costs and pricing before chasing more sales.";

    } else if (business.refunds >= 3) {

        lesson =
            "Your supplier saved you money upfront, but refunds reduced your earnings. Quality carries a financial value.";

    } else if (margin < 10) {

        lesson =
            "You generated sales with a narrow profit margin. A small increase in costs could threaten your business.";

    } else if (business.strategy === "brand") {

        lesson =
            "You chose brand storytelling over a price war. Giving customers a reason to value your product can protect your pricing.";

    } else if (business.strategy === "limited") {

        lesson =
            "You explored premium positioning. Higher margins can compensate for fewer customers when demand holds up.";

    } else {

        lesson =
            "You survived your first month. Keep balancing customer demand, production costs and cash flow.";

    }


    // DISPLAY REPORT

    document.getElementById("founderRating")
        .textContent = rating;

    document.getElementById("reportCash")
        .textContent = formatMoney(business.cash);

    document.getElementById("reportRevenue")
        .textContent = formatMoney(business.revenue);

    document.getElementById("reportExpenses")
        .textContent = formatMoney(expenses);

    document.getElementById("reportProfit")
        .textContent = formatMoney(business.profit);

    document.getElementById("reportMargin")
        .textContent = margin.toFixed(1) + "%";

    document.getElementById("reportSales")
        .textContent = business.sales;

    document.getElementById("reportRefunds")
        .textContent = business.refunds;

    document.getElementById("reportStrategy")
        .textContent = strategy;

    document.getElementById("founderLesson")
        .textContent = lesson;


    // PROFIT COLOUR

    document.getElementById("reportProfit")
        .style.color = business.profit < 0
        ? "#B52D21"
        : "var(--green)";

    document.getElementById("founderRating")
        .style.color = business.profit < 0
        ? "#B52D21"
        : "var(--green)";

}


// OPEN REPORT

reportBtn.addEventListener("click", function () {

    if (business.daysCompleted !== 30) {
        return;
    }

    generateReport();

    chapter5.hidden = true;

    founderReport.hidden = false;

    window.scrollTo(0, 0);

});


// RESET FINAL ROUND

restartGame.addEventListener("click", function () {

    finalRoundBtn.hidden = true;

    finalChoices.hidden = true;

    reportBtn.hidden = true;

    cashWarning.textContent = "";

    finalButtons.forEach(function (button) {

        button.disabled = false;

        button.classList.remove("selected");

    });

});


// PLAY AGAIN

document.getElementById("playAgain")
.addEventListener("click", function () {

    founderReport.hidden = true;

    chapter5.hidden = false;

    restartGame.click();

    window.scrollTo(0, 0);

});
// ===========================
// CHAPTER 06
// BEHIND THE ILLUSION
// ===========================

const chapter6 =
    document.getElementById("chapter6");

const storyBtn =
    document.getElementById("storyBtn");

const storyScenes =
    document.querySelectorAll(".story-scene");

const restartExperience =
    document.getElementById("restartExperience");


// STORY ANIMATIONS

function revealStory() {

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    storyScenes.forEach(function (scene) {

        scene.classList.add("prepare");

        observer.observe(scene);

    });

}


// OPEN THE FOUNDER STORY

function openStory() {


    founderReport.hidden = true;

    chapter6.hidden = false;

    document.body.classList.add("story-mode");

    window.scrollTo(0, 0);

    revealStory();

}

storyBtn.addEventListener("click", openStory);


// RESTART THE ENTIRE EXPERIENCE

restartExperience.addEventListener("click", function () {

    window.location.reload();

});

