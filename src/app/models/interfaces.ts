export interface IOlympicData {
    athlete: string;
    age: number;
    country: string;
    year: number;
    date: string;
    sport: string;
    gold: number;
    silver: number;
    bronze: number;
    total: number;
}

export interface IOlympicDataTypes extends IOlympicData {
    dateObject: Date;
    hasGold: boolean;
    dateTime: Date;
    dateTimeString: string;
    countryObject: {
        name: string;
    };
}
