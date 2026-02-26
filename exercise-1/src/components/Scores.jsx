import React from 'react';
import StatisticPanel from './statisticPanel';
const Scores = ({ courseName, courseResults }) => {
  return (
    <main className="scores-container">
      <div className="scores">
        <h1>{courseName}</h1>

        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {courseResults.map((data) => {
              return (
                <tr key={data.score}>
                  <td>{data.firstName}</td>
                  <td>{data.lastName}</td>
                  <td className={`${data.score < 50 ? "warning" : ""}`}>{data.score}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      <StatisticPanel data={courseResults}/>
      </div>
    </main>
  );
};

export default Scores;
