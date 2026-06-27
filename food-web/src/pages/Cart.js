import "./Cart.css";

function Cart() {
  return (
    <div className="cart-page">
      <div className="cart-container">

        {/* LEFT SECTION */}
        <div className="cart-left">

          <div className="cart-card account-card">
            <div>
              <h2>Account</h2>
              <p>
                To place your order now, log in to your existing account or
                sign up
              </p>

              <div className="account-buttons">
                <button className="login-btn">
                  Have an Account
                  <br />
                  <strong>LOG IN</strong>
                </button>

                <button className="signup-btn">
                  New To Food Web?
                  <br />
                  <strong>SIGN UP</strong>
                </button>
              </div>
            </div>

            <img
              src="https://cdn-icons-png.flaticon.com/512/5787/5787016.png"
              alt="food"
              className="food-img"
            />
          </div>

          <div className="cart-card">
            <h2>Delivery Address</h2>
            <button className="address-btn">
              + Add Delivery Address
            </button>
          </div>

          <div className="cart-card">
            <h2>Payment</h2>
            <p>
              To place your order now, log in to your existing account or
              sign up
            </p>

            <button className="pay-btn">Pay Now</button>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="cart-right">

          <div className="summary-card">
            <h2>Items in Cart</h2>

            <div className="item-row">
              <span>La Mushroom Pizza</span>
              <span>₹125</span>
            </div>

            <hr />

            <h3>Bill details</h3>

            <div className="bill-row">
              <span>Item Total</span>
              <span>₹125</span>
            </div>

            <div className="bill-row">
              <span>Delivery Fee | 3.0 kms</span>
              <span>₹43</span>
            </div>

            <div className="bill-row">
              <span>Platform fee</span>
              <span>₹5</span>
            </div>

            <div className="bill-row">
              <span>GST and Restaurant Charges</span>
              <span>₹79</span>
            </div>

            <hr />

            <div className="total-row">
              <strong>TO PAY</strong>
              <strong>₹125</strong>
            </div>
          </div>

          <div className="warning-card">
            <h3>
              Review your order and address details to avoid
              cancellations
            </h3>

            <p>
              <span className="note">Note:</span> If you cancel within
              60 seconds of placing your order, a 100% refund will be
              issued.
            </p>

            <p>
              Avoid cancellation as it leads to food wastage.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;