import React from "react";
import { Link } from "react-router-dom";
import "./Banner.css";

function Banner() {
    return (
        <div className="banner">
            <div className="top-banner">
                <img
                    className="banner-left"
                    src="https://www.thecocktaildb.com/images/cocktail_left.png"
                    alt="Left cocktail"
                />
                <div className="banner-center">
                    <h1>Welcome to TheCocktailDB</h1>
                    <p>
                        An open, crowd-sourced database of drinks and cocktails from around
                        the world. We also offer a <Link className="link" to="/home">free cocktail API</Link>{" "}
                        for anyone wanting to use it.
                    </p>
                    <div className="boy">
                        <Link className="free" to="/home">Free API</Link>
                        <Link className="go" to="/home">Go Premium</Link>
                    </div>
                    <p>Click above to upgrade the free Cocktail API to premium for <Link className="lifetime" to="/home">$10 lifetime one-off</Link>
                        Currently 248 supporters.
                    </p>
                </div>
                <img
                    className="banner-right"
                    src="https://www.thecocktaildb.com/images/cocktail_right.png"
                    alt="Right cocktail"
                />
            </div>
            <hr />
            <div className="top-bottom">
                <input className="input" type="text" placeholder='search for a Cocktail' />
                <div className="bannerCenter">
                    <img src="https://www.thecocktaildb.com/images/icons/cocktail-logo.png" alt="" />
                    <p>Total Drinks: 636</p>
                    <img src="https://www.thecocktaildb.com/images/icons/ingredient-logo.png" alt="" />
                    <p>Total Ingredients: 489</p>
                    <img src="https://www.thecocktaildb.com/images/icons/image2.png" alt="" />
                    <p> Drink Images: 636(93cc)</p>
                </div>
            </div>
            <hr />
        </div>
    );
}

export default Banner;

