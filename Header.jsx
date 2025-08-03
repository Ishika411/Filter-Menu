import styles from "./Header.module.css";
import Button from "../Button/Button";
import { useState } from "react";

const Header = ({data,search,filterFood,selectedBtn}) => {

    return (
        <div className={styles.headerBar}>
            <div className={styles.logoContainer}>
                <h1 className={styles.logoName}>F<span>oo</span>dy M<span>e</span>nu</h1>
                <input onChange={search} className={styles.searchBar} type="text" placeholder="Search Food" />
            </div>
            <Button filterFood={filterFood}
            selectedBtn={selectedBtn}/>
        </div>
    )
}

export default Header
