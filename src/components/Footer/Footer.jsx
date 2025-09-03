import React from 'react'
import { Link } from "react-router-dom";
import "./Footer.css"
function Footer() {
    return (
        <div className='TheCocktail'>
            <div className='TheCocktail-2'>
                <p>© 2025 TheCocktailDB.
                    Proudly built in the UK </p>
                <img src="https://www.thecocktaildb.com/images/icons/flags/big/16/gb.png" alt="" />
            </div>
            <div className='TheCocktail-3'>
                <p>Socials:</p>
                <img src="https://www.thecocktaildb.com/images/facebook_icon.png" alt="" />
                <img src="https://www.thecocktaildb.com/images/twitter_icon.png" alt="" />
                <img src="https://www.thecocktaildb.com/images/discord_icon.png" alt="" />
            </div>
            <div className='TheCocktail-5'>
                <Link to="/home">Missing </Link>
                <Link to="/home">About</Link>
                <Link to="/home">Faq </Link>
                <Link to="/home">Contact</Link>
            </div>
        </div>
    )
}

export default Footer
