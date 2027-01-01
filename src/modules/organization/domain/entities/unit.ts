import { Entity } from "@shared/domain/entity.js";
import { UnitName } from "@organization/domain/value-objects/unit-name.js";
import { Timezone } from "@organization/domain/value-objects/timezone.js";

export interface UnitProps {
    id: string;
    name: UnitName;
    timezone: Timezone
}

export class Unit extends Entity {

    private constructor(
        id: string,
        public readonly name: UnitName,
        public readonly timezone: Timezone,
    ) {
        super(id);
    }

    static create(props: UnitProps): Unit {
        return new Unit(
            props.id,
            props.name,
            props.timezone,
        );
    }
}