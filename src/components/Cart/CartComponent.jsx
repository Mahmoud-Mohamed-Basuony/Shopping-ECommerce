import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addCart, delCart, removeFromCart } from '../../redux/action'; 
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import CloseIcon from '@mui/icons-material/Close';
import './Cart.css'; // هننقل الستايل لملف خارجي عشان الـ Media Queries

const CartComponent = () => {
    const state = useSelector((state) => state.handleCart);
    const dispatch = useDispatch();
    const totalPrice = state.reduce((acc, item) => acc + (item.price * item.qty), 0);

    return (
        <div className="cart-page-container">
            {/* قسم المنتجات */}
            <div className="cart-items-section">
                {state.length > 0 ? (
                    state.map((product) => (
                        <div key={product.id} className="cart-item-card">
                            <CloseIcon 
                                onClick={() => dispatch(removeFromCart(product))}
                                className="close-btn"
                            />
                            
                            <div className="item-details-wrapper">
                                <img src={product.thumbnail} alt={product.title} className="product-img" />
                                
                                <div className="text-info">
                                    <h3 className="product-title">{product.title}</h3>
                                    <p className="price-calc">
                                        ${product.price.toFixed(2)} * {product.qty} = 
                                        <span className="sub-total">
                                            ${(product.price * product.qty).toFixed(2)}
                                        </span>
                                    </p>
                                </div>
                            </div>

                            <div className="controls">
                                <button onClick={() => dispatch(addCart(product))} className="ctrl-btn">
                                    <AddIcon fontSize="small" />
                                </button>
                                <button onClick={() => dispatch(delCart(product))} className="ctrl-btn">
                                    <RemoveIcon fontSize="small" />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-msg">Your cart is empty</div>
                )}
            </div>

            {/* قسم الـ Summary */}
            <div className="summary-section">
                <div className="summary-card">
                    <h3 className="summary-title">Cart Summary</h3>
                    <p className="total-label">Total Price :</p>
                    <h2 className="total-amount">${totalPrice.toFixed(2)}</h2>
                    <button className="checkout-btn">Check Out</button>
                </div>
            </div>
        </div>
    );
};

export default CartComponent;