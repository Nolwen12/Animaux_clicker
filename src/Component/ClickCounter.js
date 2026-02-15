import { useSelector, useDispatch } from 'react-redux';
import { incrementCount } from '../counterSlice';

function ClickCounter()
{
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return(
        <div>
            <div>
                <p>Vous avez cliquez {count} fois</p>
                <button aria-label="Increment value" onClick={() => dispatch(incrementCount())}> 
                    Cliquer pour avoir un animal
                </button>
            </div>
        </div>
    )
}

export default ClickCounter;