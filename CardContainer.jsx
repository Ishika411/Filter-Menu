import Card from "../Card/Card";
import styles from "./CardsContainer.module.css"
const CardContainer = ({Data}) => {

    return (
        <div className={styles.menuBox}>
            <div className={styles.allCards}>

                {Data.map((data) => {
                    return (
                        <Card
                            key={data.name}
                            data={data} />
                    )
                })}

            </div>
        </div>
    )
}

export default CardContainer
