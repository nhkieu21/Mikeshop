import React, {useState} from "react";
import Header from "../components/Header/Header";
import {useDispatch, useSelector} from "react-redux";
import {savePaymentMethod} from "../Redux/Actions/Cart/CartActions";

const PaymentScreen = ({history}) => {
    window.scrollTo(0, 0);

    const cart = useSelector((state) => state.cart)
    const {shippingAddress} = cart

    if (!shippingAddress) {
        history.push("/shipping")
    }

    const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery")

    const dispatch = useDispatch()

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod))
        history.push("/placeOrder")
    };
    return (<>
        <Header/>
        <div className="container d-flex justify-content-center align-items-center login-center">
            <form
                className="Login2 col-md-8 col-lg-4 col-11"
                onSubmit={submitHandler}
            >
                <h6>PAYMENT CONFIRMATION</h6>
                <div className="payment-container">

                    <div className="radio-container">
                    <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        value="PayPal"
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label">PayPal</label>
                    </div>

                    <div className="radio-container">
                    <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        value="Momo"
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label">Momo</label>
                    </div>

                    <div className="radio-container">
                    <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        value="ZaloPay"
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label">ZaloPay</label>
                    </div>

                </div>

                <button type="submit">
                    Continue
                </button>
            </form>
        </div>
    </>);
};

export default PaymentScreen;
