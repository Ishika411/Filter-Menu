import styles from "./Button.module.css"
const Button = ({filterFood,selectedBtn}) => {
    const arr=["All","Breakfast","Lunch","Dinner"]
  return (
    <div className={styles.btnContainer}>
        {arr.map((value)=>{
            const isSelected=value.toLowerCase()===selectedBtn;
            return(
                <button
                onClick={()=>filterFood(value)}
                key={value}
                className={`${styles.typeBtn} ${isSelected ? styles.selectedBtn : styles.unselectedBtn}`}>
                   {value}
                </button>
            )
        })}
    </div>
  )
}

export default Button
