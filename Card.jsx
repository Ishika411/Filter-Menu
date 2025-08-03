import styles from "./Card.module.css";
import { FaStar } from "react-icons/fa6";

const Card = ({data}) => {
  const arr=[1,2,3,4,5];
    let p=data.price;
  return (
    <div className={styles.dishCard}>
      <img src={data.photo} alt="" />
      <div className={styles.aboutDish}>
        <h4>{data.name}</h4>
        <p>{data.text}</p>
        <div className={styles.dishPrice}>
          {arr.map((val)=>{
            return (
              <FaStar key={val} className={styles.star}/>
            )
          })}
            <p>${p.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}

export default Card
