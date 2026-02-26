import calculateScores from "../utils/calculateScore"
const StatisticPanel = ({data}) => {
 const scores = data.map((d)=> d.score);
 const result = calculateScores(scores);
  return (
    <div className="statisticPanel">
            <div className="min">

                <h3>min</h3>
                <p>{result.minimum}</p>
            </div>
            <div className="avg">
                <h3>avg</h3>
                <p>{result.average}</p>
            </div>
            <div className="max">
                <h3>max</h3>
                <p>{result.maximum}</p>
            </div>
    </div>
  )
}

export default StatisticPanel