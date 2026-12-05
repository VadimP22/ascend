import AppButton from "./shared/AppButton/ui/AppButton";
import AppCard from "./shared/AppCard/ui/AppCard";
import "./App.css";

function App() {
    return (
        <main
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "#0C0C0E",
                display: "flex",
                gap: 12,
                padding: 24,
                flexWrap: "wrap",
                alignItems: "center",
            }}
        >
            <AppCard>
                <AppButton primary>+ Записать дело</AppButton>
                <AppButton>Статистика</AppButton>
                <AppButton primary disabled>
                    + Записать дело
                </AppButton>
                <AppButton disabled>Статистика</AppButton>
            </AppCard>
        </main>
    );
}

export default App;
