// Week 7 Portfolio Task: Discount Calculator Component
// Student: Dinesh Gharti | ID: 3215166 | Lab Group 24
const DiscountCalculator = ({ productName, price }) => {
    const calculateDiscount = () => {
        // read the discount percentage entered by the user
        const discountRate = document.getElementById("discountRate").value;
        // final price = price - (price * discount / 100)
        const discountAmount = Number(price) * Number(discountRate) / 100;
        const finalPrice = Number(price) - discountAmount;
        // show the result below the button in bold and a different colour
        document.getElementById("discountMessage").innerHTML =
            `<b style="color:crimson">Discounted price (${discountRate}% off): £${finalPrice.toFixed(2)}</b>`;
    };
    return (
        <div>
            <h2>{productName}</h2>
            <p>Price: £{price}</p>
            <label>Enter Discount (%): </label>
            <input
                type="text"
                id="discountRate"
            />
            <br /><br />
            <button onClick={calculateDiscount}>
                Calculate Discount
            </button>
            <p id="discountMessage"></p>
        </div>
    );
};
export default DiscountCalculator;
