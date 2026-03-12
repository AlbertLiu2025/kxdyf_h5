export enum ChatChannel {
    TEXAS = "TEXAS_",
}

export enum ViewOrder {
    Toast = 1,
    Loading = 2,
    AlertDialog = 3,
    POP = 100,
}

export const S_PROP_COST = {
    NORMAL : [
        {blind : 1     , costRate : 5},
        {blind : 2     , costRate : 2.5},
        {blind : 5     , costRate : 1},
        {blind : 10    , costRate : 1},
        {blind : 20    , costRate : 0.5},
        {blind : 25    , costRate : 0.4},
        {blind : 50    , costRate : 0.2},
        {blind : 100   , costRate : 0.5},
        {blind : 200   , costRate : 0.25},
        {blind : 250   , costRate : 0.2},
        {blind : 500   , costRate : 0.1},
        {blind : 1000  , costRate : 0.1},
        {blind : 2000  , costRate : 0.05},
        {blind : 2500  , costRate : 0.04},
        {blind : 5000  , costRate : 0.02},
        {blind : 10000 , costRate : 0.05},
        {blind : 20000 , costRate : 0.025},
        {blind : 25000 , costRate : 0.02},
        {blind : 50000 , costRate : 0.01},
        {blind : 100000, costRate : 0.01},
        {blind : 150000, costRate : 0.04},
        {blind : 200000, costRate : 0.005},
        {blind : 500000, costRate : 0.002},
    ],
    MATCH : [
		{entryFee : 10000,   cost : 500},
		{entryFee : 20000,   cost : 500},
		{entryFee : 50000,   cost : 500},
		{entryFee : 100000,  cost : 1000},
		{entryFee : 200000,  cost : 1000},
		{entryFee : 500000,  cost : 1000},
		{entryFee : 1000000, cost : 1000},
    ],
	PROMOTION : {
		cost : 500,
	},
	MTT : {
		cost : 500,
	},
    BETROOM : {
        cost : 500,
	},
};
