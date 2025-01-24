import './App.css';
import {useState} from "react";
const cardImages = [
    { "src" : "/img/helmet-1.png"},
    { "src" : "/img/potion-1.png"},
    { "src" : "/img/ring-1.png"},
    { "src" : "/img/scroll-1.png"},
    { "src" : "/img/shield-1.png"},
    { "src" : "/img/sword-1.png"},
]
function App() {
    const [cards, setCards] = useState([]);
    const [turns, setTurns] = useState(0);
    const [openedCount, setOpenedCount] = useState(0);
    const [prevOpenedImg, setPrevOpenedImg] = useState('');
    const MAX_OPENED_COUNT = 2;
    // shuffle cards
    const shuffleCards = () => {
        const shuffledCards = [...cardImages, ...cardImages]
            .sort(() => { return Math.random() - 0.5 })
            .map((card)=> ({ ...card, id: Math.random(), isOpened: false, solved: false }))
        setTurns(0)
        setCards(shuffledCards)
    }
    // const makeCardsClosed = () => {
    //     const closedCards = cards.map((card)=>({...card, isOpened: false}));
    //     setCards(closedCards);
    // }
    const onIconClick = ({id, src, isOpened, solved}) => {
        if (!isOpened) {
            setTurns(turns + 1);


                if (prevOpenedImg === src && openedCount === MAX_OPENED_COUNT - 1) {
                    // match
                    setPrevOpenedImg('')
                    setOpenedCount(0)
                    const tutu = cards.map(
                        (card) => {
                            let editedCard = card;
                            if (card.src === src) {
                                editedCard = {...card, solved: true, isOpened: true}
                            }
                            return editedCard;
                        }
                    );
                    setCards(tutu);
                } else {
                    if (prevOpenedImg) {
                        setPrevOpenedImg('');
                    } else {
                        setPrevOpenedImg(src);
                    }
                    //
                    const fff = cards.map(
                        (card) => {
                            let editedCard = card;
                            if (card.id === id) {
                                editedCard = {...card, isOpened: true}
                            } else if (openedCount === MAX_OPENED_COUNT && card.isOpened === true && !card.solved) {
                                editedCard = {...card, isOpened: false}
                            }
                            return editedCard;
                        }
                    );
                    setCards(fff);
                    //
                }

            setOpenedCount(openedCount === MAX_OPENED_COUNT ? 1 : openedCount + 1);
        }
    }
  return (
    <div className="App">
      <h1>Magic match - { turns }</h1>
      <button onClick={shuffleCards}> New game </button>
        <div className="card-grid">
            {
                cards.map(card => (
                    <div className="card" key={card.id} onClick={ () => onIconClick({...card}) }>
                        <div>
                            {
                                card.isOpened ? <img className="front" src={card.src} alt="card front"/> :
                                    <img className="back" src="/img/cover.png" alt="card back"/>

                            }
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  );
}

export default App;
