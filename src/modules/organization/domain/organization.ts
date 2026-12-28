// Aggregate root: Organization

import { AggregateRoot } from "../../../shared/domain/aggregate-root.js";
import { DomainError } from "../../../shared/domain/domain-error.js";

import { OrganizationName } from "./value-objects/organization-name.js";
import { UnitName } from "./value-objects/unit-name.js";
import { Timezone } from "./value-objects/timezone.js";
import { Unit } from "./entities/unit.js";

export interface CreateOrganizationProps {
    id: string;
    name: string;
    firstUnit: {
        id: string;
        name: string;
        timezone: string;
    };
    createdAt?: Date;
}

export class Organization extends AggregateRoot {

    private constructor(
        id: string,
        public readonly name: OrganizationName,
        public readonly units: Unit[],
        public readonly createdAt: Date,
    ){
        super(id);
    }

    static create(props: CreateOrganizationProps): Organization {
        if(!Organization.isUuid(props.id) || !Organization.isUuid(props.firstUnit.id)){
            throw new DomainError(
                "Identifiers must be valid UUID's",
                "UUID_INVALID"
            );
        }

        const organization = new Organization(
            props.id, 
            OrganizationName.create(props.name),
            [],
            props.createdAt ?? new Date()
        );
        // For crating an organization, a first unit must be added by definition
        organization.addUnit(
            Unit.create({
                id: props.firstUnit.id,
                name: UnitName.create(props.firstUnit.name),
                timezone: Timezone.create(props.firstUnit.timezone),
            })
        );

        return organization;
    }

    getUnits(): readonly Unit[] {
        return [...this.units];
    }

    private addUnit(unit: Unit): void {
        const alreadyExists = this.units.some(item => item.id === unit.id);

        if(alreadyExists) {
            throw new DomainError(
                "Unit already exists in organization",
                "UNIT_ALREADY_EXISTS"
            );
        }

        this.units.push(unit);
    }

    // This regular expression works for uuid in general (v1, v4, v6, v7), but not constrains only to uuid v7 that will be used.
    static isUuid(value: string): boolean {
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);    
    } 
}