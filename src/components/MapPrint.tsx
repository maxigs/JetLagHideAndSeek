// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck This should not be edited
import "leaflet-easyprint";

import L from "leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

import { useT } from "@/i18n";

export const MapPrint = (props) => {
    const map = useMap();
    const t = useT();

    useEffect(() => {
        const control = L.easyPrint({
            ...props,
            title: t.options.mapPrint.title,
            defaultSizeTitles: {
                Current: t.options.mapPrint.currentSize,
                A4Landscape: t.options.mapPrint.a4Landscape,
                A4Portrait: t.options.mapPrint.a4Portrait,
            },
        });
        map.addControl(control);
        return () => {
            map.removeControl(control);
        };
        // The options come from constant JSX props; a new props object on every
        // render must not re-create the print control
        // eslint-disable-next-line @eslint-react/exhaustive-deps
    }, [map, t]);

    return null;
};
