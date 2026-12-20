// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck This should not be edited
import "leaflet-easyprint";

import L from "leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

export const MapPrint = (props) => {
    const map = useMap();

    useEffect(() => {
        const control = L.easyPrint({
            ...props,
        });
        map.addControl(control);
        return () => {
            map.removeControl(control);
        };
        // The options come from constant JSX props; a new props object on every
        // render must not re-create the print control
        // eslint-disable-next-line @eslint-react/exhaustive-deps
    }, [map]);

    return null;
};
