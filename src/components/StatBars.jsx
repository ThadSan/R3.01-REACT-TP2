import StatBar from "./StatBar.jsx";
const statsDefault = [
    {
        name: "Vitesse",
        current: 115,
        max: 130,
        type: "stamina"
    },
    {
        name: "Compte-tour",
        current: 2100,
        max: 6600,
        type: "mana"
    },
    {
        name: "Temperature d'huile",
        current: 98,
        max: 150,
        type: "hp"
    }
];

export default function StatBars({ stats = statsDefault }) {
    return (
        <div className="stack">
            {stats.map((stat) => (
                <StatBar key={stat.name} {...stat} /> // + opti
            ))}
        </div>
    );
}