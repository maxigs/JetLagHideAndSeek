import { useT } from "@/i18n";
import type { Units } from "@/maps/schema";

import { Select } from "./ui/select";

export const UnitSelect = ({
    unit,
    onChange,
    disabled,
}: {
    unit: Units;
    onChange: (unit: Units) => void;
    disabled?: boolean;
}) => {
    const t = useT();

    return (
        <Select
            trigger={t.options.unitSelect.trigger}
            options={{
                miles: t.common.units.miles,
                kilometers: t.common.units.kilometers,
                meters: t.common.units.meters,
            }}
            disabled={disabled}
            value={unit}
            onValueChange={onChange}
        />
    );
};
