import { LandingHero } from "../components/LandingHero";
import { LandingModules } from "../components/LandingModules";
import { LandingHighlights } from "../components/LandingHighlights";
import { LandingCta } from "../components/LandingCta";

export const HomePage = () => {
    return (
        <div className="container-fluid">
            <div className="d-flex flex-column min-vh-100 bg-white">
                <LandingHero />
                <LandingModules />
                <LandingHighlights />
                <LandingCta />
            </div>
        </div>
    );
};
