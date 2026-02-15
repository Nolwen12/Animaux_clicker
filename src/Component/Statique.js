import { useSelector, useDispatch } from "react-redux";
import { decrementCount, buyMultiplicateur } from "../counterSlice";

function Statique()
{
    const count = useSelector((state) => state.counter.value);
    
   // let multiplicateur = [1, 2, 3, 5];
    const dispatch = useDispatch();
    const multiplicateur = useSelector(state => state.counter.multiplicateur);
    const productionAuto = useSelector(state => state.counter.productionAuto);

    const multiTotal = multiplicateur;
    const multi = count * multiTotal;

    const cookiesParSeconde = productionAuto * multiplicateur;
    const cookiesParMinute = cookiesParSeconde * 60;
    
    return (
        <>
            <button onClick={multi}> Acheter {multiplicateur}</button> 
            <p>Cookies par seconde : {cookiesParSeconde}</p>
            <p>Cookies par minute : {cookiesParMinute}</p>
            <p>Multiplicateur x{multiplicateur}</p>
        </>
    )
} 

export default Statique;