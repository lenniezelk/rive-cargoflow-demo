export interface TruckData {
    id: string;
    registrationNumber: string;
    currentLocation: string;
    from: string; // 3-letter city code
    fuelLevel: number; // percentage (0-100)
    engineTemp: number; // percentage (0-100)
    batteryLevel: number; // percentage (0-100)
    status: 'Critical' | 'Completed' | 'Delayed' | 'On Route';
    driver: string;
    cargo: string;
    destination: string; // 3-letter city code
    eta: string;
    load: string;
    routeProgress: number; // percentage (0-100)
    distance: string;
}

export const trucksData: TruckData[] = [
    {
        id: 'TRK001',
        registrationNumber: 'KCA 123A',
        currentLocation: 'Nairobi',
        from: 'NBO',
        fuelLevel: 75,
        engineTemp: 55,
        batteryLevel: 95,
        status: 'On Route',
        driver: 'John Kamau',
        cargo: 'Electronics',
        destination: 'MBA',
        eta: '2h 45min',
        load: '18 Tons',
        routeProgress: 45,
        distance: '185 Km'
    },
    {
        id: 'TRK002',
        registrationNumber: 'KCB 456B',
        currentLocation: 'Mombasa',
        from: 'MBA',
        fuelLevel: 15, // Low fuel - extreme
        engineTemp: 92, // High temp - extreme
        batteryLevel: 88,
        status: 'Critical',
        driver: 'Mary Wanjiru',
        cargo: 'Construction Materials',
        destination: 'KIS',
        eta: '45min',
        load: '24 Tons',
        routeProgress: 85,
        distance: '52 Km'
    },
    {
        id: 'TRK003',
        registrationNumber: 'KCC 789C',
        currentLocation: 'Kisumu',
        from: 'KIS',
        fuelLevel: 92,
        engineTemp: 48,
        batteryLevel: 45, // Low battery - extreme
        status: 'On Route',
        driver: 'Peter Ochieng',
        cargo: 'Agricultural Produce',
        destination: 'NBO',
        eta: '2h 45min',
        load: '15 Tons',
        routeProgress: 62,
        distance: '190 Km'
    },
    {
        id: 'TRK004',
        registrationNumber: 'KCD 321D',
        currentLocation: 'Nakuru',
        from: 'NKU',
        fuelLevel: 5, // Critical fuel - extreme
        engineTemp: 58,
        batteryLevel: 78,
        status: 'Critical',
        driver: 'Samuel Kipchoge',
        cargo: 'Dairy Products',
        destination: 'NBO',
        eta: '1h 30min',
        load: '12 Tons',
        routeProgress: 55,
        distance: '95 Km'
    },
    {
        id: 'TRK005',
        registrationNumber: 'KCE 654E',
        currentLocation: 'Eldoret',
        from: 'EDL',
        fuelLevel: 68,
        engineTemp: 95, // Very high temp - extreme
        batteryLevel: 91,
        status: 'Delayed',
        driver: 'Grace Chebet',
        cargo: 'Grains',
        destination: 'MBA',
        eta: '3h 15min',
        load: '28 Tons',
        routeProgress: 35,
        distance: '245 Km'
    },
    {
        id: 'TRK006',
        registrationNumber: 'KCF 987F',
        currentLocation: 'Thika',
        from: 'THK',
        fuelLevel: 82,
        engineTemp: 52,
        batteryLevel: 12, // Critical battery - extreme
        status: 'Critical',
        driver: 'David Mwangi',
        cargo: 'Beverages',
        destination: 'KIS',
        eta: '1h 45min',
        load: '20 Tons',
        routeProgress: 70,
        distance: '125 Km'
    },
    {
        id: 'TRK007',
        registrationNumber: 'KCG 147G',
        currentLocation: 'Machakos',
        from: 'MKS',
        fuelLevel: 55,
        engineTemp: 60,
        batteryLevel: 85,
        status: 'On Route',
        driver: 'Alice Mutua',
        cargo: 'Textiles',
        destination: 'NBO',
        eta: '55min',
        load: '16 Tons',
        routeProgress: 78,
        distance: '68 Km'
    },
    {
        id: 'TRK008',
        registrationNumber: 'KCH 258H',
        currentLocation: 'Nyeri',
        from: 'NYE',
        fuelLevel: 3, // Almost empty - extreme
        engineTemp: 10, // Very low temp - extreme
        batteryLevel: 72,
        status: 'Critical',
        driver: 'James Kariuki',
        cargo: 'Coffee',
        destination: 'MBA',
        eta: '4h 10min',
        load: '8 Tons',
        routeProgress: 42,
        distance: '315 Km'
    },
    {
        id: 'TRK009',
        registrationNumber: 'KCI 369I',
        currentLocation: 'Malindi',
        from: 'MYD',
        fuelLevel: 88,
        engineTemp: 98, // Overheating - extreme
        batteryLevel: 65,
        status: 'Delayed',
        driver: 'Rose Adhiambo',
        cargo: 'Seafood',
        destination: 'NBO',
        eta: '2h 20min',
        load: '22 Tons',
        routeProgress: 28,
        distance: '160 Km'
    },
    {
        id: 'TRK010',
        registrationNumber: 'KCJ 741J',
        currentLocation: 'Kitale',
        from: 'KTL',
        fuelLevel: 71,
        engineTemp: 51,
        batteryLevel: 8, // Very low battery - extreme
        status: 'Critical',
        driver: 'Thomas Wekesa',
        cargo: 'Farm Equipment',
        destination: 'NKU',
        eta: '3h 5min',
        load: '19 Tons',
        routeProgress: 50,
        distance: '230 Km'
    },
    {
        id: 'TRK011',
        registrationNumber: 'KCK 852K',
        currentLocation: 'Garissa',
        from: 'GAS',
        fuelLevel: 12, // Low fuel - extreme
        engineTemp: 88, // High temp - extreme
        batteryLevel: 55,
        status: 'Critical',
        driver: 'Hassan Abdi',
        cargo: 'Livestock Feed',
        destination: 'NBO',
        eta: '5h 30min',
        load: '25 Tons',
        routeProgress: 22,
        distance: '380 Km'
    },
    {
        id: 'TRK012',
        registrationNumber: 'KCL 963L',
        currentLocation: 'Kakamega',
        from: 'KKG',
        fuelLevel: 79,
        engineTemp: 54,
        batteryLevel: 93,
        status: 'On Route',
        driver: 'Faith Wafula',
        cargo: 'Sugar',
        destination: 'KIS',
        eta: '1h 15min',
        load: '30 Tons',
        routeProgress: 68,
        distance: '82 Km'
    },
    {
        id: 'TRK013',
        registrationNumber: 'KCM 159M',
        currentLocation: 'Meru',
        from: 'MRU',
        fuelLevel: 95,
        engineTemp: 5, // Very low temp - extreme
        batteryLevel: 18, // Low battery - extreme
        status: 'Delayed',
        driver: 'Daniel M\'maitima',
        cargo: 'Miraa',
        destination: 'NBO',
        eta: '2h 50min',
        load: '10 Tons',
        routeProgress: 38,
        distance: '205 Km'
    },
    {
        id: 'TRK014',
        registrationNumber: 'KCN 357N',
        currentLocation: 'Naivasha',
        from: 'NVA',
        fuelLevel: 8, // Critical fuel - extreme
        engineTemp: 62,
        batteryLevel: 81,
        status: 'Critical',
        driver: 'Catherine Njeri',
        cargo: 'Flowers',
        destination: 'NBO',
        eta: '35min',
        load: '5 Tons',
        routeProgress: 92,
        distance: '42 Km'
    },
    {
        id: 'TRK015',
        registrationNumber: 'KCO 486O',
        currentLocation: 'Kericho',
        from: 'KRC',
        fuelLevel: 64,
        engineTemp: 93, // Overheating - extreme
        batteryLevel: 76,
        status: 'Delayed',
        driver: 'William Ruto',
        cargo: 'Tea',
        destination: 'MBA',
        eta: '4h 40min',
        load: '14 Tons',
        routeProgress: 25,
        distance: '340 Km'
    },
    {
        id: 'TRK016',
        registrationNumber: 'KCP 597P',
        currentLocation: 'Isiolo',
        from: 'ISO',
        fuelLevel: 42,
        engineTemp: 8, // Very low temp - extreme
        batteryLevel: 6, // Critical battery - extreme
        status: 'Critical',
        driver: 'Ibrahim Mohamed',
        cargo: 'Fuel Drums',
        destination: 'MSB',
        eta: '6h 20min',
        load: '32 Tons',
        routeProgress: 15,
        distance: '420 Km'
    },
    {
        id: 'TRK017',
        registrationNumber: 'KCQ 608Q',
        currentLocation: 'Bungoma',
        from: 'BUG',
        fuelLevel: 1, // Empty - extreme
        engineTemp: 65,
        batteryLevel: 68,
        status: 'Critical',
        driver: 'Sarah Wanyonyi',
        cargo: 'Maize',
        destination: 'EDL',
        eta: '40min',
        load: '27 Tons',
        routeProgress: 88,
        distance: '48 Km'
    },
    {
        id: 'TRK018',
        registrationNumber: 'KCR 719R',
        currentLocation: 'Voi',
        from: 'VOI',
        fuelLevel: 77,
        engineTemp: 97, // Extremely high - extreme
        batteryLevel: 89,
        status: 'Delayed',
        driver: 'Joseph Mutinda',
        cargo: 'Minerals',
        destination: 'MBA',
        eta: '3h 55min',
        load: '21 Tons',
        routeProgress: 32,
        distance: '285 Km'
    },
    {
        id: 'TRK019',
        registrationNumber: 'KCS 820S',
        currentLocation: 'Embu',
        from: 'EMB',
        fuelLevel: 58,
        engineTemp: 12, // Very low temp - extreme
        batteryLevel: 4, // Critical battery - extreme
        status: 'Critical',
        driver: 'Lucy Wambui',
        cargo: 'Rice',
        destination: 'NBO',
        eta: '1h 50min',
        load: '13 Tons',
        routeProgress: 58,
        distance: '135 Km'
    }
];

export const deliveryStatuses = ['All', 'On Route', 'Delayed', 'Critical'];

interface CityMarker {
    [key: string]: string;
}

export const cityMarkers: CityMarker = {
    'lodwar': 'Lodwar',
    'eldoret': 'Eldoret',
    'elwak': 'Elwak',
    'kisumu': 'Kisumu',
    'kitale': 'Kitale',
    'lamu': 'Lamu',
    'malindi': 'Malindi',
    'mombasa': 'Mombasa',
    'mtitoandei': 'Mtito Andei',
    'nairobi': 'Nairobi',
    'naivasha': 'Naivasha',
    'nakuru': 'Nakuru',
    'namanga': 'Namanga',
    'nyeri': 'Nyeri',
    'thika': 'Thika',
    'voi': 'Voi',
    'wajir': 'Wajir'
}
