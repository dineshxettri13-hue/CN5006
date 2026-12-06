// Week 7 portfolio question: a component that takes two numbers as properties,
// adds them on the click event of the button and displays the sum.
function AddNumbers(props) {
    const showSum = () => {
        const sum = Number(props.num1) + Number(props.num2);
        document.getElementById("sumResult").innerHTML = `<b style="color:blue">Sum of ${props.num1} and ${props.num2} = ${sum}</b>`;
    };
    return (
        <div>
            <h2>Add Two Numbers</h2>
            <p>Number 1: {props.num1} &nbsp; Number 2: {props.num2}</p>
            <button value={props.color} onClick={showSum}>Add Numbers</button>
            <p id="sumResult"></p>
        </div>
    );
}
export default AddNumbers;
