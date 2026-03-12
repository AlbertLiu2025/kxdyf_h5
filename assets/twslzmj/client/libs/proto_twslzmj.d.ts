type Long = protobuf.Long;
// DO NOT EDIT! This is a generated file. Edit the JSDoc in src/*.js instead and run 'npm run types'.

/** Namespace Common. */
declare namespace Common {

    /** Properties of a HuInfo. */
    interface IHuInfo {

        /** HuInfo card */
        card?: (number|null);

        /** HuInfo huType */
        huType?: (number|null);

        /** HuInfo remain */
        remain?: (number|null);

        /** HuInfo totalFan */
        totalFan?: (number|null);

        /** HuInfo totalBei */
        totalBei?: (number|null);

        /** HuInfo fanInfo */
        fanInfo?: (Common.IFanInfo[]|null);
    }

    /** Represents a HuInfo. */
    class HuInfo implements IHuInfo {

        /**
         * Constructs a new HuInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IHuInfo);

        /** HuInfo card. */
        public card: number;

        /** HuInfo huType. */
        public huType: number;

        /** HuInfo remain. */
        public remain: number;

        /** HuInfo totalFan. */
        public totalFan: number;

        /** HuInfo totalBei. */
        public totalBei: number;

        /** HuInfo fanInfo. */
        public fanInfo: Common.IFanInfo[];

        /**
         * Creates a new HuInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuInfo instance
         */
        public static create(properties?: Common.IHuInfo): Common.HuInfo;

        /**
         * Encodes the specified HuInfo message. Does not implicitly {@link Common.HuInfo.verify|verify} messages.
         * @param message HuInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IHuInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HuInfo message, length delimited. Does not implicitly {@link Common.HuInfo.verify|verify} messages.
         * @param message HuInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IHuInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HuInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.HuInfo;

        /**
         * Decodes a HuInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.HuInfo;

        /**
         * Verifies a HuInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a TingInfo. */
    interface ITingInfo {

        /** TingInfo card */
        card?: (number|null);

        /** TingInfo info */
        info?: (Common.IHuInfo[]|null);
    }

    /** Represents a TingInfo. */
    class TingInfo implements ITingInfo {

        /**
         * Constructs a new TingInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.ITingInfo);

        /** TingInfo card. */
        public card: number;

        /** TingInfo info. */
        public info: Common.IHuInfo[];

        /**
         * Creates a new TingInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TingInfo instance
         */
        public static create(properties?: Common.ITingInfo): Common.TingInfo;

        /**
         * Encodes the specified TingInfo message. Does not implicitly {@link Common.TingInfo.verify|verify} messages.
         * @param message TingInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.ITingInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified TingInfo message, length delimited. Does not implicitly {@link Common.TingInfo.verify|verify} messages.
         * @param message TingInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.ITingInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a TingInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.TingInfo;

        /**
         * Decodes a TingInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.TingInfo;

        /**
         * Verifies a TingInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FanInfo. */
    interface IFanInfo {

        /** FanInfo type */
        type?: (string|null);

        /** FanInfo fan */
        fan?: (number|null);

        /** FanInfo bei */
        bei?: (number|null);
    }

    /** Represents a FanInfo. */
    class FanInfo implements IFanInfo {

        /**
         * Constructs a new FanInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IFanInfo);

        /** FanInfo type. */
        public type: string;

        /** FanInfo fan. */
        public fan: number;

        /** FanInfo bei. */
        public bei: number;

        /**
         * Creates a new FanInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FanInfo instance
         */
        public static create(properties?: Common.IFanInfo): Common.FanInfo;

        /**
         * Encodes the specified FanInfo message. Does not implicitly {@link Common.FanInfo.verify|verify} messages.
         * @param message FanInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IFanInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FanInfo message, length delimited. Does not implicitly {@link Common.FanInfo.verify|verify} messages.
         * @param message FanInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IFanInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FanInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.FanInfo;

        /**
         * Decodes a FanInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.FanInfo;

        /**
         * Verifies a FanInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleInfo. */
    interface ISettleInfo {

        /** SettleInfo fan */
        fan?: (number|null);

        /** SettleInfo bei */
        bei?: (number|null);

        /** SettleInfo bWin */
        bWin?: (number|null);

        /** SettleInfo fanInfo */
        fanInfo?: (Common.IFanInfo[]|null);

        /** SettleInfo turnExp */
        turnExp?: (number|Long|null);

        /** SettleInfo winMoney */
        winMoney?: (number|Long|null);

        /** SettleInfo turnMoney */
        turnMoney?: (number|Long|null);

        /** SettleInfo moneyItemList */
        moneyItemList?: (Common.ISettleMoney[]|null);

        /** SettleInfo isBroked */
        isBroked?: (number|null);

        /** SettleInfo isLessWin */
        isLessWin?: (number|null);

        /** SettleInfo isTing */
        isTing?: (number|null);

        /** SettleInfo totalFan */
        totalFan?: (number|null);

        /** SettleInfo fengDingFan */
        fengDingFan?: (number|null);
    }

    /** Represents a SettleInfo. */
    class SettleInfo implements ISettleInfo {

        /**
         * Constructs a new SettleInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.ISettleInfo);

        /** SettleInfo fan. */
        public fan: number;

        /** SettleInfo bei. */
        public bei: number;

        /** SettleInfo bWin. */
        public bWin: number;

        /** SettleInfo fanInfo. */
        public fanInfo: Common.IFanInfo[];

        /** SettleInfo turnExp. */
        public turnExp: (number|Long);

        /** SettleInfo winMoney. */
        public winMoney: (number|Long);

        /** SettleInfo turnMoney. */
        public turnMoney: (number|Long);

        /** SettleInfo moneyItemList. */
        public moneyItemList: Common.ISettleMoney[];

        /** SettleInfo isBroked. */
        public isBroked: number;

        /** SettleInfo isLessWin. */
        public isLessWin: number;

        /** SettleInfo isTing. */
        public isTing: number;

        /** SettleInfo totalFan. */
        public totalFan: number;

        /** SettleInfo fengDingFan. */
        public fengDingFan: number;

        /**
         * Creates a new SettleInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleInfo instance
         */
        public static create(properties?: Common.ISettleInfo): Common.SettleInfo;

        /**
         * Encodes the specified SettleInfo message. Does not implicitly {@link Common.SettleInfo.verify|verify} messages.
         * @param message SettleInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.ISettleInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleInfo message, length delimited. Does not implicitly {@link Common.SettleInfo.verify|verify} messages.
         * @param message SettleInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.ISettleInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.SettleInfo;

        /**
         * Decodes a SettleInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.SettleInfo;

        /**
         * Verifies a SettleInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleMoney. */
    interface ISettleMoney {

        /** SettleMoney name */
        name?: (string|null);

        /** SettleMoney totalMoney */
        totalMoney?: (number|Long|null);

        /** SettleMoney p2pMoney */
        p2pMoney?: ((number|Long)[]|null);

        /** SettleMoney isShow */
        isShow?: (number|null);
    }

    /** Represents a SettleMoney. */
    class SettleMoney implements ISettleMoney {

        /**
         * Constructs a new SettleMoney.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.ISettleMoney);

        /** SettleMoney name. */
        public name: string;

        /** SettleMoney totalMoney. */
        public totalMoney: (number|Long);

        /** SettleMoney p2pMoney. */
        public p2pMoney: (number|Long)[];

        /** SettleMoney isShow. */
        public isShow: number;

        /**
         * Creates a new SettleMoney instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleMoney instance
         */
        public static create(properties?: Common.ISettleMoney): Common.SettleMoney;

        /**
         * Encodes the specified SettleMoney message. Does not implicitly {@link Common.SettleMoney.verify|verify} messages.
         * @param message SettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.ISettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleMoney message, length delimited. Does not implicitly {@link Common.SettleMoney.verify|verify} messages.
         * @param message SettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.ISettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleMoney message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.SettleMoney;

        /**
         * Decodes a SettleMoney message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.SettleMoney;

        /**
         * Verifies a SettleMoney message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a Card. */
    interface ICard {

        /** Card card */
        card?: (number|null);

        /** Card status */
        status?: (number|null);
    }

    /** Represents a Card. */
    class Card implements ICard {

        /**
         * Constructs a new Card.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.ICard);

        /** Card card. */
        public card: number;

        /** Card status. */
        public status: number;

        /**
         * Creates a new Card instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Card instance
         */
        public static create(properties?: Common.ICard): Common.Card;

        /**
         * Encodes the specified Card message. Does not implicitly {@link Common.Card.verify|verify} messages.
         * @param message Card message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.ICard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Card message, length delimited. Does not implicitly {@link Common.Card.verify|verify} messages.
         * @param message Card message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.ICard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Card message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.Card;

        /**
         * Decodes a Card message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.Card;

        /**
         * Verifies a Card message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a Cards. */
    interface ICards {

        /** Cards cards */
        cards?: (number[]|null);
    }

    /** Represents a Cards. */
    class Cards implements ICards {

        /**
         * Constructs a new Cards.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.ICards);

        /** Cards cards. */
        public cards: number[];

        /**
         * Creates a new Cards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Cards instance
         */
        public static create(properties?: Common.ICards): Common.Cards;

        /**
         * Encodes the specified Cards message. Does not implicitly {@link Common.Cards.verify|verify} messages.
         * @param message Cards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.ICards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Cards message, length delimited. Does not implicitly {@link Common.Cards.verify|verify} messages.
         * @param message Cards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.ICards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Cards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.Cards;

        /**
         * Decodes a Cards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.Cards;

        /**
         * Verifies a Cards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HandOpGroup. */
    interface IHandOpGroup {

        /** HandOpGroup opCode */
        opCode?: (number|Long|null);

        /** HandOpGroup opCards */
        opCards?: (number[]|null);
    }

    /** Represents a HandOpGroup. */
    class HandOpGroup implements IHandOpGroup {

        /**
         * Constructs a new HandOpGroup.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IHandOpGroup);

        /** HandOpGroup opCode. */
        public opCode: (number|Long);

        /** HandOpGroup opCards. */
        public opCards: number[];

        /**
         * Creates a new HandOpGroup instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HandOpGroup instance
         */
        public static create(properties?: Common.IHandOpGroup): Common.HandOpGroup;

        /**
         * Encodes the specified HandOpGroup message. Does not implicitly {@link Common.HandOpGroup.verify|verify} messages.
         * @param message HandOpGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IHandOpGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HandOpGroup message, length delimited. Does not implicitly {@link Common.HandOpGroup.verify|verify} messages.
         * @param message HandOpGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IHandOpGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HandOpGroup message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HandOpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.HandOpGroup;

        /**
         * Decodes a HandOpGroup message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HandOpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.HandOpGroup;

        /**
         * Verifies a HandOpGroup message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an OpGroup. */
    interface IOpGroup {

        /** OpGroup opCode */
        opCode?: (number|Long|null);

        /** OpGroup cardsList */
        cardsList?: (Common.ICards[]|null);
    }

    /** Represents an OpGroup. */
    class OpGroup implements IOpGroup {

        /**
         * Constructs a new OpGroup.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IOpGroup);

        /** OpGroup opCode. */
        public opCode: (number|Long);

        /** OpGroup cardsList. */
        public cardsList: Common.ICards[];

        /**
         * Creates a new OpGroup instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OpGroup instance
         */
        public static create(properties?: Common.IOpGroup): Common.OpGroup;

        /**
         * Encodes the specified OpGroup message. Does not implicitly {@link Common.OpGroup.verify|verify} messages.
         * @param message OpGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IOpGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified OpGroup message, length delimited. Does not implicitly {@link Common.OpGroup.verify|verify} messages.
         * @param message OpGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IOpGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an OpGroup message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.OpGroup;

        /**
         * Decodes an OpGroup message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.OpGroup;

        /**
         * Verifies an OpGroup message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PlayerInfo. */
    interface IPlayerInfo {

        /** PlayerInfo seatId */
        seatId?: (number|null);

        /** PlayerInfo userId */
        userId?: (number|Long|null);

        /** PlayerInfo isReady */
        isReady?: (number|null);

        /** PlayerInfo isAi */
        isAi?: (number|null);

        /** PlayerInfo strUserInfo */
        strUserInfo?: (string|null);

        /** PlayerInfo money */
        money?: (number|Long|null);

        /** PlayerInfo tingOpcode */
        tingOpcode?: (number|null);

        /** PlayerInfo tryTingOpcode */
        tryTingOpcode?: (number|null);

        /** PlayerInfo cardCount */
        cardCount?: (number|null);

        /** PlayerInfo handCards */
        handCards?: (number[]|null);

        /** PlayerInfo opGroups */
        opGroups?: (Common.IHandOpGroup[]|null);

        /** PlayerInfo outCards */
        outCards?: (Common.ICard[]|null);

        /** PlayerInfo status */
        status?: (number|null);

        /** PlayerInfo huCard */
        huCard?: (number|null);

        /** PlayerInfo opExtend */
        opExtend?: (string|null);

        /** PlayerInfo huInfoList */
        huInfoList?: (string|null);

        /** PlayerInfo isHu */
        isHu?: (number|null);
    }

    /** Represents a PlayerInfo. */
    class PlayerInfo implements IPlayerInfo {

        /**
         * Constructs a new PlayerInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IPlayerInfo);

        /** PlayerInfo seatId. */
        public seatId: number;

        /** PlayerInfo userId. */
        public userId: (number|Long);

        /** PlayerInfo isReady. */
        public isReady: number;

        /** PlayerInfo isAi. */
        public isAi: number;

        /** PlayerInfo strUserInfo. */
        public strUserInfo: string;

        /** PlayerInfo money. */
        public money: (number|Long);

        /** PlayerInfo tingOpcode. */
        public tingOpcode: number;

        /** PlayerInfo tryTingOpcode. */
        public tryTingOpcode: number;

        /** PlayerInfo cardCount. */
        public cardCount: number;

        /** PlayerInfo handCards. */
        public handCards: number[];

        /** PlayerInfo opGroups. */
        public opGroups: Common.IHandOpGroup[];

        /** PlayerInfo outCards. */
        public outCards: Common.ICard[];

        /** PlayerInfo status. */
        public status: number;

        /** PlayerInfo huCard. */
        public huCard: number;

        /** PlayerInfo opExtend. */
        public opExtend: string;

        /** PlayerInfo huInfoList. */
        public huInfoList: string;

        /** PlayerInfo isHu. */
        public isHu: number;

        /**
         * Creates a new PlayerInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerInfo instance
         */
        public static create(properties?: Common.IPlayerInfo): Common.PlayerInfo;

        /**
         * Encodes the specified PlayerInfo message. Does not implicitly {@link Common.PlayerInfo.verify|verify} messages.
         * @param message PlayerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IPlayerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PlayerInfo message, length delimited. Does not implicitly {@link Common.PlayerInfo.verify|verify} messages.
         * @param message PlayerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IPlayerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.PlayerInfo;

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.PlayerInfo;

        /**
         * Verifies a PlayerInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a TimerInfo. */
    interface ITimerInfo {

        /** TimerInfo timerId */
        timerId?: (number|null);

        /** TimerInfo timeout */
        timeout?: (number|null);
    }

    /** Represents a TimerInfo. */
    class TimerInfo implements ITimerInfo {

        /**
         * Constructs a new TimerInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.ITimerInfo);

        /** TimerInfo timerId. */
        public timerId: number;

        /** TimerInfo timeout. */
        public timeout: number;

        /**
         * Creates a new TimerInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TimerInfo instance
         */
        public static create(properties?: Common.ITimerInfo): Common.TimerInfo;

        /**
         * Encodes the specified TimerInfo message. Does not implicitly {@link Common.TimerInfo.verify|verify} messages.
         * @param message TimerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.ITimerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified TimerInfo message, length delimited. Does not implicitly {@link Common.TimerInfo.verify|verify} messages.
         * @param message TimerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.ITimerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a TimerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.TimerInfo;

        /**
         * Decodes a TimerInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.TimerInfo;

        /**
         * Verifies a TimerInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a RoomCfg. */
    interface IRoomCfg {

        /** RoomCfg baseChip */
        baseChip?: (number|null);

        /** RoomCfg level */
        level?: (number|null);

        /** RoomCfg fee */
        fee?: (number|null);

        /** RoomCfg baseChipDi */
        baseChipDi?: (number|null);

        /** RoomCfg gameMode */
        gameMode?: (number|null);

        /** RoomCfg bugMode */
        bugMode?: (number|null);
    }

    /** Represents a RoomCfg. */
    class RoomCfg implements IRoomCfg {

        /**
         * Constructs a new RoomCfg.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IRoomCfg);

        /** RoomCfg baseChip. */
        public baseChip: number;

        /** RoomCfg level. */
        public level: number;

        /** RoomCfg fee. */
        public fee: number;

        /** RoomCfg baseChipDi. */
        public baseChipDi: number;

        /** RoomCfg gameMode. */
        public gameMode: number;

        /** RoomCfg bugMode. */
        public bugMode: number;

        /**
         * Creates a new RoomCfg instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RoomCfg instance
         */
        public static create(properties?: Common.IRoomCfg): Common.RoomCfg;

        /**
         * Encodes the specified RoomCfg message. Does not implicitly {@link Common.RoomCfg.verify|verify} messages.
         * @param message RoomCfg message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IRoomCfg, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified RoomCfg message, length delimited. Does not implicitly {@link Common.RoomCfg.verify|verify} messages.
         * @param message RoomCfg message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IRoomCfg, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a RoomCfg message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RoomCfg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.RoomCfg;

        /**
         * Decodes a RoomCfg message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RoomCfg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.RoomCfg;

        /**
         * Verifies a RoomCfg message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GameInfo. */
    interface IGameInfo {

        /** GameInfo bankSeatId */
        bankSeatId?: (number|null);

        /** GameInfo dices */
        dices?: (number[]|null);

        /** GameInfo remainCardCount */
        remainCardCount?: (number|null);

        /** GameInfo timerInfoList */
        timerInfoList?: (Common.ITimerInfo[]|null);

        /** GameInfo mySeatId */
        mySeatId?: (number|null);

        /** GameInfo totalCardCount */
        totalCardCount?: (number|null);

        /** GameInfo fanGangPai */
        fanGangPai?: (number[]|null);

        /** GameInfo extendInfo */
        extendInfo?: (string|null);
    }

    /** Represents a GameInfo. */
    class GameInfo implements IGameInfo {

        /**
         * Constructs a new GameInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IGameInfo);

        /** GameInfo bankSeatId. */
        public bankSeatId: number;

        /** GameInfo dices. */
        public dices: number[];

        /** GameInfo remainCardCount. */
        public remainCardCount: number;

        /** GameInfo timerInfoList. */
        public timerInfoList: Common.ITimerInfo[];

        /** GameInfo mySeatId. */
        public mySeatId: number;

        /** GameInfo totalCardCount. */
        public totalCardCount: number;

        /** GameInfo fanGangPai. */
        public fanGangPai: number[];

        /** GameInfo extendInfo. */
        public extendInfo: string;

        /**
         * Creates a new GameInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameInfo instance
         */
        public static create(properties?: Common.IGameInfo): Common.GameInfo;

        /**
         * Encodes the specified GameInfo message. Does not implicitly {@link Common.GameInfo.verify|verify} messages.
         * @param message GameInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IGameInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GameInfo message, length delimited. Does not implicitly {@link Common.GameInfo.verify|verify} messages.
         * @param message GameInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IGameInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GameInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GameInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.GameInfo;

        /**
         * Decodes a GameInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GameInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.GameInfo;

        /**
         * Verifies a GameInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a RoomInfo. */
    interface IRoomInfo {

        /** RoomInfo roomCfg */
        roomCfg?: (Common.IRoomCfg|null);

        /** RoomInfo gameInfo */
        gameInfo?: (Common.IGameInfo|null);
    }

    /** Represents a RoomInfo. */
    class RoomInfo implements IRoomInfo {

        /**
         * Constructs a new RoomInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IRoomInfo);

        /** RoomInfo roomCfg. */
        public roomCfg?: (Common.IRoomCfg|null);

        /** RoomInfo gameInfo. */
        public gameInfo?: (Common.IGameInfo|null);

        /**
         * Creates a new RoomInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RoomInfo instance
         */
        public static create(properties?: Common.IRoomInfo): Common.RoomInfo;

        /**
         * Encodes the specified RoomInfo message. Does not implicitly {@link Common.RoomInfo.verify|verify} messages.
         * @param message RoomInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IRoomInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified RoomInfo message, length delimited. Does not implicitly {@link Common.RoomInfo.verify|verify} messages.
         * @param message RoomInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IRoomInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a RoomInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.RoomInfo;

        /**
         * Decodes a RoomInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.RoomInfo;

        /**
         * Verifies a RoomInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an OnceSettleMoney. */
    interface IOnceSettleMoney {

        /** OnceSettleMoney seatId */
        seatId?: (number|null);

        /** OnceSettleMoney userId */
        userId?: (number|Long|null);

        /** OnceSettleMoney money */
        money?: (number|Long|null);

        /** OnceSettleMoney winMoney */
        winMoney?: (number|Long|null);

        /** OnceSettleMoney p2pMoney */
        p2pMoney?: ((number|Long)[]|null);

        /** OnceSettleMoney isBroked */
        isBroked?: (number|null);

        /** OnceSettleMoney isLessWin */
        isLessWin?: (number|null);

        /** OnceSettleMoney fan */
        fan?: (number|null);

        /** OnceSettleMoney bei */
        bei?: (number|null);

        /** OnceSettleMoney fanInfo */
        fanInfo?: (Common.IFanInfo[]|null);

        /** OnceSettleMoney name */
        name?: (string|null);

        /** OnceSettleMoney isTing */
        isTing?: (number|null);
    }

    /** Represents an OnceSettleMoney. */
    class OnceSettleMoney implements IOnceSettleMoney {

        /**
         * Constructs a new OnceSettleMoney.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IOnceSettleMoney);

        /** OnceSettleMoney seatId. */
        public seatId: number;

        /** OnceSettleMoney userId. */
        public userId: (number|Long);

        /** OnceSettleMoney money. */
        public money: (number|Long);

        /** OnceSettleMoney winMoney. */
        public winMoney: (number|Long);

        /** OnceSettleMoney p2pMoney. */
        public p2pMoney: (number|Long)[];

        /** OnceSettleMoney isBroked. */
        public isBroked: number;

        /** OnceSettleMoney isLessWin. */
        public isLessWin: number;

        /** OnceSettleMoney fan. */
        public fan: number;

        /** OnceSettleMoney bei. */
        public bei: number;

        /** OnceSettleMoney fanInfo. */
        public fanInfo: Common.IFanInfo[];

        /** OnceSettleMoney name. */
        public name: string;

        /** OnceSettleMoney isTing. */
        public isTing: number;

        /**
         * Creates a new OnceSettleMoney instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OnceSettleMoney instance
         */
        public static create(properties?: Common.IOnceSettleMoney): Common.OnceSettleMoney;

        /**
         * Encodes the specified OnceSettleMoney message. Does not implicitly {@link Common.OnceSettleMoney.verify|verify} messages.
         * @param message OnceSettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IOnceSettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified OnceSettleMoney message, length delimited. Does not implicitly {@link Common.OnceSettleMoney.verify|verify} messages.
         * @param message OnceSettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IOnceSettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.OnceSettleMoney;

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.OnceSettleMoney;

        /**
         * Verifies an OnceSettleMoney message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GameState. */
    interface IGameState {

        /** GameState state */
        state?: (number|null);

        /** GameState yongPaiData */
        yongPaiData?: (number[]|null);
    }

    /** Represents a GameState. */
    class GameState implements IGameState {

        /**
         * Constructs a new GameState.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IGameState);

        /** GameState state. */
        public state: number;

        /** GameState yongPaiData. */
        public yongPaiData: number[];

        /**
         * Creates a new GameState instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameState instance
         */
        public static create(properties?: Common.IGameState): Common.GameState;

        /**
         * Encodes the specified GameState message. Does not implicitly {@link Common.GameState.verify|verify} messages.
         * @param message GameState message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IGameState, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GameState message, length delimited. Does not implicitly {@link Common.GameState.verify|verify} messages.
         * @param message GameState message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IGameState, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GameState message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GameState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.GameState;

        /**
         * Decodes a GameState message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GameState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.GameState;

        /**
         * Verifies a GameState message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HuSeatInfo. */
    interface IHuSeatInfo {

        /** HuSeatInfo paoSeatId */
        paoSeatId?: (number|null);

        /** HuSeatInfo huSeatList */
        huSeatList?: (number[]|null);
    }

    /** Represents a HuSeatInfo. */
    class HuSeatInfo implements IHuSeatInfo {

        /**
         * Constructs a new HuSeatInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Common.IHuSeatInfo);

        /** HuSeatInfo paoSeatId. */
        public paoSeatId: number;

        /** HuSeatInfo huSeatList. */
        public huSeatList: number[];

        /**
         * Creates a new HuSeatInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuSeatInfo instance
         */
        public static create(properties?: Common.IHuSeatInfo): Common.HuSeatInfo;

        /**
         * Encodes the specified HuSeatInfo message. Does not implicitly {@link Common.HuSeatInfo.verify|verify} messages.
         * @param message HuSeatInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Common.IHuSeatInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HuSeatInfo message, length delimited. Does not implicitly {@link Common.HuSeatInfo.verify|verify} messages.
         * @param message HuSeatInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Common.IHuSeatInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HuSeatInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuSeatInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Common.HuSeatInfo;

        /**
         * Decodes a HuSeatInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuSeatInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Common.HuSeatInfo;

        /**
         * Verifies a HuSeatInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }
}

/** Namespace Game. */
declare namespace Game {

    /** Properties of a UserLoginRoom. */
    interface IUserLoginRoom {

        /** UserLoginRoom roomInfo */
        roomInfo?: (Common.IRoomInfo|null);

        /** UserLoginRoom playerList */
        playerList?: (Common.IPlayerInfo[]|null);
    }

    /** Represents a UserLoginRoom. */
    class UserLoginRoom implements IUserLoginRoom {

        /**
         * Constructs a new UserLoginRoom.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserLoginRoom);

        /** UserLoginRoom roomInfo. */
        public roomInfo?: (Common.IRoomInfo|null);

        /** UserLoginRoom playerList. */
        public playerList: Common.IPlayerInfo[];

        /**
         * Creates a new UserLoginRoom instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserLoginRoom instance
         */
        public static create(properties?: Game.IUserLoginRoom): Game.UserLoginRoom;

        /**
         * Encodes the specified UserLoginRoom message. Does not implicitly {@link Game.UserLoginRoom.verify|verify} messages.
         * @param message UserLoginRoom message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserLoginRoom, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserLoginRoom message, length delimited. Does not implicitly {@link Game.UserLoginRoom.verify|verify} messages.
         * @param message UserLoginRoom message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserLoginRoom, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserLoginRoom;

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserLoginRoom;

        /**
         * Verifies a UserLoginRoom message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FixBanker. */
    interface IFixBanker {

        /** FixBanker bankSeatId */
        bankSeatId?: (number|null);

        /** FixBanker remainCardNum */
        remainCardNum?: (number|null);

        /** FixBanker fengStatus */
        fengStatus?: (number|null);

        /** FixBanker sequenceBanker */
        sequenceBanker?: (number|null);
    }

    /** Represents a FixBanker. */
    class FixBanker implements IFixBanker {

        /**
         * Constructs a new FixBanker.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFixBanker);

        /** FixBanker bankSeatId. */
        public bankSeatId: number;

        /** FixBanker remainCardNum. */
        public remainCardNum: number;

        /** FixBanker fengStatus. */
        public fengStatus: number;

        /** FixBanker sequenceBanker. */
        public sequenceBanker: number;

        /**
         * Creates a new FixBanker instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FixBanker instance
         */
        public static create(properties?: Game.IFixBanker): Game.FixBanker;

        /**
         * Encodes the specified FixBanker message. Does not implicitly {@link Game.FixBanker.verify|verify} messages.
         * @param message FixBanker message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFixBanker, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FixBanker message, length delimited. Does not implicitly {@link Game.FixBanker.verify|verify} messages.
         * @param message FixBanker message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFixBanker, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FixBanker message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FixBanker
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FixBanker;

        /**
         * Decodes a FixBanker message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FixBanker
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FixBanker;

        /**
         * Verifies a FixBanker message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a QuanfengInfo. */
    interface IQuanfengInfo {

        /** QuanfengInfo quan */
        quan?: (number|null);

        /** QuanfengInfo ju */
        ju?: (number|null);
    }

    /** Represents a QuanfengInfo. */
    class QuanfengInfo implements IQuanfengInfo {

        /**
         * Constructs a new QuanfengInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IQuanfengInfo);

        /** QuanfengInfo quan. */
        public quan: number;

        /** QuanfengInfo ju. */
        public ju: number;

        /**
         * Creates a new QuanfengInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QuanfengInfo instance
         */
        public static create(properties?: Game.IQuanfengInfo): Game.QuanfengInfo;

        /**
         * Encodes the specified QuanfengInfo message. Does not implicitly {@link Game.QuanfengInfo.verify|verify} messages.
         * @param message QuanfengInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IQuanfengInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified QuanfengInfo message, length delimited. Does not implicitly {@link Game.QuanfengInfo.verify|verify} messages.
         * @param message QuanfengInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IQuanfengInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a QuanfengInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns QuanfengInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.QuanfengInfo;

        /**
         * Decodes a QuanfengInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns QuanfengInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.QuanfengInfo;

        /**
         * Verifies a QuanfengInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SubDiceInfo. */
    interface ISubDiceInfo {

        /** SubDiceInfo seatId */
        seatId?: (number|null);

        /** SubDiceInfo dices */
        dices?: (number[]|null);

        /** SubDiceInfo totlePoint */
        totlePoint?: (number|null);
    }

    /** Represents a SubDiceInfo. */
    class SubDiceInfo implements ISubDiceInfo {

        /**
         * Constructs a new SubDiceInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISubDiceInfo);

        /** SubDiceInfo seatId. */
        public seatId: number;

        /** SubDiceInfo dices. */
        public dices: number[];

        /** SubDiceInfo totlePoint. */
        public totlePoint: number;

        /**
         * Creates a new SubDiceInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SubDiceInfo instance
         */
        public static create(properties?: Game.ISubDiceInfo): Game.SubDiceInfo;

        /**
         * Encodes the specified SubDiceInfo message. Does not implicitly {@link Game.SubDiceInfo.verify|verify} messages.
         * @param message SubDiceInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISubDiceInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SubDiceInfo message, length delimited. Does not implicitly {@link Game.SubDiceInfo.verify|verify} messages.
         * @param message SubDiceInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISubDiceInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SubDiceInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SubDiceInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SubDiceInfo;

        /**
         * Decodes a SubDiceInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SubDiceInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SubDiceInfo;

        /**
         * Verifies a SubDiceInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a RollDice. */
    interface IRollDice {

        /** RollDice diceInfo */
        diceInfo?: (Game.ISubDiceInfo[]|null);
    }

    /** Represents a RollDice. */
    class RollDice implements IRollDice {

        /**
         * Constructs a new RollDice.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IRollDice);

        /** RollDice diceInfo. */
        public diceInfo: Game.ISubDiceInfo[];

        /**
         * Creates a new RollDice instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RollDice instance
         */
        public static create(properties?: Game.IRollDice): Game.RollDice;

        /**
         * Encodes the specified RollDice message. Does not implicitly {@link Game.RollDice.verify|verify} messages.
         * @param message RollDice message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IRollDice, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified RollDice message, length delimited. Does not implicitly {@link Game.RollDice.verify|verify} messages.
         * @param message RollDice message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IRollDice, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a RollDice message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RollDice
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.RollDice;

        /**
         * Decodes a RollDice message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RollDice
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.RollDice;

        /**
         * Verifies a RollDice message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DealCard. */
    interface IDealCard {

        /** DealCard cards */
        cards?: (number[]|null);

        /** DealCard cardsCount */
        cardsCount?: (number[]|null);

        /** DealCard remainCardsCount */
        remainCardsCount?: (number|null);
    }

    /** Represents a DealCard. */
    class DealCard implements IDealCard {

        /**
         * Constructs a new DealCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDealCard);

        /** DealCard cards. */
        public cards: number[];

        /** DealCard cardsCount. */
        public cardsCount: number[];

        /** DealCard remainCardsCount. */
        public remainCardsCount: number;

        /**
         * Creates a new DealCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DealCard instance
         */
        public static create(properties?: Game.IDealCard): Game.DealCard;

        /**
         * Encodes the specified DealCard message. Does not implicitly {@link Game.DealCard.verify|verify} messages.
         * @param message DealCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDealCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DealCard message, length delimited. Does not implicitly {@link Game.DealCard.verify|verify} messages.
         * @param message DealCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDealCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DealCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DealCard;

        /**
         * Decodes a DealCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DealCard;

        /**
         * Verifies a DealCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GrabCard. */
    interface IGrabCard {

        /** GrabCard seatId */
        seatId?: (number|null);

        /** GrabCard userId */
        userId?: (number|Long|null);

        /** GrabCard card */
        card?: (number|null);

        /** GrabCard extendInfo */
        extendInfo?: (string|null);

        /** GrabCard remainCardNum */
        remainCardNum?: (number|null);
    }

    /** Represents a GrabCard. */
    class GrabCard implements IGrabCard {

        /**
         * Constructs a new GrabCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IGrabCard);

        /** GrabCard seatId. */
        public seatId: number;

        /** GrabCard userId. */
        public userId: (number|Long);

        /** GrabCard card. */
        public card: number;

        /** GrabCard extendInfo. */
        public extendInfo: string;

        /** GrabCard remainCardNum. */
        public remainCardNum: number;

        /**
         * Creates a new GrabCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GrabCard instance
         */
        public static create(properties?: Game.IGrabCard): Game.GrabCard;

        /**
         * Encodes the specified GrabCard message. Does not implicitly {@link Game.GrabCard.verify|verify} messages.
         * @param message GrabCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IGrabCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GrabCard message, length delimited. Does not implicitly {@link Game.GrabCard.verify|verify} messages.
         * @param message GrabCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IGrabCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GrabCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.GrabCard;

        /**
         * Decodes a GrabCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.GrabCard;

        /**
         * Verifies a GrabCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HandCard. */
    interface IHandCard {

        /** HandCard handCards */
        handCards?: (number[]|null);

        /** HandCard opGroups */
        opGroups?: (Common.IHandOpGroup[]|null);

        /** HandCard huCard */
        huCard?: (number|null);

        /** HandCard tingCard */
        tingCard?: (number|null);

        /** HandCard isUnTing */
        isUnTing?: (number|null);

        /** HandCard customData */
        customData?: (string|null);
    }

    /** Represents a HandCard. */
    class HandCard implements IHandCard {

        /**
         * Constructs a new HandCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IHandCard);

        /** HandCard handCards. */
        public handCards: number[];

        /** HandCard opGroups. */
        public opGroups: Common.IHandOpGroup[];

        /** HandCard huCard. */
        public huCard: number;

        /** HandCard tingCard. */
        public tingCard: number;

        /** HandCard isUnTing. */
        public isUnTing: number;

        /** HandCard customData. */
        public customData: string;

        /**
         * Creates a new HandCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HandCard instance
         */
        public static create(properties?: Game.IHandCard): Game.HandCard;

        /**
         * Encodes the specified HandCard message. Does not implicitly {@link Game.HandCard.verify|verify} messages.
         * @param message HandCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IHandCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HandCard message, length delimited. Does not implicitly {@link Game.HandCard.verify|verify} messages.
         * @param message HandCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IHandCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HandCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HandCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.HandCard;

        /**
         * Decodes a HandCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HandCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.HandCard;

        /**
         * Verifies a HandCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an OperationResult. */
    interface IOperationResult {

        /** OperationResult seatId */
        seatId?: (number|null);

        /** OperationResult userId */
        userId?: (number|Long|null);

        /** OperationResult opCode */
        opCode?: (number|Long|null);

        /** OperationResult opCard */
        opCard?: (number|null);

        /** OperationResult opCards */
        opCards?: (number[]|null);

        /** OperationResult cardSeatId */
        cardSeatId?: (number|null);

        /** OperationResult cardUserId */
        cardUserId?: (number|Long|null);

        /** OperationResult handCard */
        handCard?: (Game.IHandCard|null);

        /** OperationResult huNum */
        huNum?: (number|null);

        /** OperationResult huInfo */
        huInfo?: (Common.IHuSeatInfo|null);

        /** OperationResult tingInfos */
        tingInfos?: (Common.IHuInfo[]|null);

        /** OperationResult CustomData */
        CustomData?: (string|null);

        /** OperationResult extendInfo */
        extendInfo?: (string|null);
    }

    /** Represents an OperationResult. */
    class OperationResult implements IOperationResult {

        /**
         * Constructs a new OperationResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IOperationResult);

        /** OperationResult seatId. */
        public seatId: number;

        /** OperationResult userId. */
        public userId: (number|Long);

        /** OperationResult opCode. */
        public opCode: (number|Long);

        /** OperationResult opCard. */
        public opCard: number;

        /** OperationResult opCards. */
        public opCards: number[];

        /** OperationResult cardSeatId. */
        public cardSeatId: number;

        /** OperationResult cardUserId. */
        public cardUserId: (number|Long);

        /** OperationResult handCard. */
        public handCard?: (Game.IHandCard|null);

        /** OperationResult huNum. */
        public huNum: number;

        /** OperationResult huInfo. */
        public huInfo?: (Common.IHuSeatInfo|null);

        /** OperationResult tingInfos. */
        public tingInfos: Common.IHuInfo[];

        /** OperationResult CustomData. */
        public CustomData: string;

        /** OperationResult extendInfo. */
        public extendInfo: string;

        /**
         * Creates a new OperationResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OperationResult instance
         */
        public static create(properties?: Game.IOperationResult): Game.OperationResult;

        /**
         * Encodes the specified OperationResult message. Does not implicitly {@link Game.OperationResult.verify|verify} messages.
         * @param message OperationResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IOperationResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified OperationResult message, length delimited. Does not implicitly {@link Game.OperationResult.verify|verify} messages.
         * @param message OperationResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IOperationResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an OperationResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.OperationResult;

        /**
         * Decodes an OperationResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.OperationResult;

        /**
         * Verifies an OperationResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a gangOperationResult. */
    interface IgangOperationResult {

        /** gangOperationResult seatId */
        seatId?: (number|null);

        /** gangOperationResult userId */
        userId?: (number|Long|null);

        /** gangOperationResult gangNum */
        gangNum?: (number|null);

        /** gangOperationResult gangType */
        gangType?: (string|null);
    }

    /** Represents a gangOperationResult. */
    class gangOperationResult implements IgangOperationResult {

        /**
         * Constructs a new gangOperationResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IgangOperationResult);

        /** gangOperationResult seatId. */
        public seatId: number;

        /** gangOperationResult userId. */
        public userId: (number|Long);

        /** gangOperationResult gangNum. */
        public gangNum: number;

        /** gangOperationResult gangType. */
        public gangType: string;

        /**
         * Creates a new gangOperationResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns gangOperationResult instance
         */
        public static create(properties?: Game.IgangOperationResult): Game.gangOperationResult;

        /**
         * Encodes the specified gangOperationResult message. Does not implicitly {@link Game.gangOperationResult.verify|verify} messages.
         * @param message gangOperationResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IgangOperationResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified gangOperationResult message, length delimited. Does not implicitly {@link Game.gangOperationResult.verify|verify} messages.
         * @param message gangOperationResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IgangOperationResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a gangOperationResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns gangOperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.gangOperationResult;

        /**
         * Decodes a gangOperationResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns gangOperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.gangOperationResult;

        /**
         * Verifies a gangOperationResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an Operation. */
    interface IOperation {

        /** Operation seatId */
        seatId?: (number|null);

        /** Operation userId */
        userId?: (number|Long|null);

        /** Operation cardSeatId */
        cardSeatId?: (number|null);

        /** Operation cardUserId */
        cardUserId?: (number|Long|null);

        /** Operation opGroups */
        opGroups?: (Common.IOpGroup[]|null);

        /** Operation tingInfos */
        tingInfos?: (Common.ITingInfo[]|null);

        /** Operation extendInfo */
        extendInfo?: (string|null);
    }

    /** Represents an Operation. */
    class Operation implements IOperation {

        /**
         * Constructs a new Operation.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IOperation);

        /** Operation seatId. */
        public seatId: number;

        /** Operation userId. */
        public userId: (number|Long);

        /** Operation cardSeatId. */
        public cardSeatId: number;

        /** Operation cardUserId. */
        public cardUserId: (number|Long);

        /** Operation opGroups. */
        public opGroups: Common.IOpGroup[];

        /** Operation tingInfos. */
        public tingInfos: Common.ITingInfo[];

        /** Operation extendInfo. */
        public extendInfo: string;

        /**
         * Creates a new Operation instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Operation instance
         */
        public static create(properties?: Game.IOperation): Game.Operation;

        /**
         * Encodes the specified Operation message. Does not implicitly {@link Game.Operation.verify|verify} messages.
         * @param message Operation message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IOperation, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Operation message, length delimited. Does not implicitly {@link Game.Operation.verify|verify} messages.
         * @param message Operation message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IOperation, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an Operation message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.Operation;

        /**
         * Decodes an Operation message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.Operation;

        /**
         * Verifies an Operation message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleRecordData. */
    interface ISettleRecordData {

        /** SettleRecordData huType */
        huType?: (number|null);

        /** SettleRecordData huCard */
        huCard?: (number|null);

        /** SettleRecordData losers */
        losers?: (number[]|null);

        /** SettleRecordData paoSeatId */
        paoSeatId?: (number|null);

        /** SettleRecordData winners */
        winners?: (number[]|null);
    }

    /** Represents a SettleRecordData. */
    class SettleRecordData implements ISettleRecordData {

        /**
         * Constructs a new SettleRecordData.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISettleRecordData);

        /** SettleRecordData huType. */
        public huType: number;

        /** SettleRecordData huCard. */
        public huCard: number;

        /** SettleRecordData losers. */
        public losers: number[];

        /** SettleRecordData paoSeatId. */
        public paoSeatId: number;

        /** SettleRecordData winners. */
        public winners: number[];

        /**
         * Creates a new SettleRecordData instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleRecordData instance
         */
        public static create(properties?: Game.ISettleRecordData): Game.SettleRecordData;

        /**
         * Encodes the specified SettleRecordData message. Does not implicitly {@link Game.SettleRecordData.verify|verify} messages.
         * @param message SettleRecordData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISettleRecordData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleRecordData message, length delimited. Does not implicitly {@link Game.SettleRecordData.verify|verify} messages.
         * @param message SettleRecordData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISettleRecordData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SettleRecordData;

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SettleRecordData;

        /**
         * Verifies a SettleRecordData message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a Settle. */
    interface ISettle {

        /** Settle settleMoney */
        settleMoney?: (Common.IOnceSettleMoney[]|null);

        /** Settle opCode */
        opCode?: (number|null);
    }

    /** Represents a Settle. */
    class Settle implements ISettle {

        /**
         * Constructs a new Settle.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISettle);

        /** Settle settleMoney. */
        public settleMoney: Common.IOnceSettleMoney[];

        /** Settle opCode. */
        public opCode: number;

        /**
         * Creates a new Settle instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Settle instance
         */
        public static create(properties?: Game.ISettle): Game.Settle;

        /**
         * Encodes the specified Settle message. Does not implicitly {@link Game.Settle.verify|verify} messages.
         * @param message Settle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Settle message, length delimited. Does not implicitly {@link Game.Settle.verify|verify} messages.
         * @param message Settle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Settle message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.Settle;

        /**
         * Decodes a Settle message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.Settle;

        /**
         * Verifies a Settle message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserCancel. */
    interface IUserCancel {

        /** UserCancel code */
        code?: (number|Long|null);
    }

    /** Represents a UserCancel. */
    class UserCancel implements IUserCancel {

        /**
         * Constructs a new UserCancel.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserCancel);

        /** UserCancel code. */
        public code: (number|Long);

        /**
         * Creates a new UserCancel instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserCancel instance
         */
        public static create(properties?: Game.IUserCancel): Game.UserCancel;

        /**
         * Encodes the specified UserCancel message. Does not implicitly {@link Game.UserCancel.verify|verify} messages.
         * @param message UserCancel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserCancel, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserCancel message, length delimited. Does not implicitly {@link Game.UserCancel.verify|verify} messages.
         * @param message UserCancel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserCancel, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserCancel message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserCancel;

        /**
         * Decodes a UserCancel message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserCancel;

        /**
         * Verifies a UserCancel message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PackageAck. */
    interface IPackageAck {

        /** PackageAck cmd */
        cmd?: (number|Long|null);

        /** PackageAck result */
        result?: (number|null);

        /** PackageAck msg */
        msg?: (string|null);
    }

    /** Represents a PackageAck. */
    class PackageAck implements IPackageAck {

        /**
         * Constructs a new PackageAck.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPackageAck);

        /** PackageAck cmd. */
        public cmd: (number|Long);

        /** PackageAck result. */
        public result: number;

        /** PackageAck msg. */
        public msg: string;

        /**
         * Creates a new PackageAck instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PackageAck instance
         */
        public static create(properties?: Game.IPackageAck): Game.PackageAck;

        /**
         * Encodes the specified PackageAck message. Does not implicitly {@link Game.PackageAck.verify|verify} messages.
         * @param message PackageAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPackageAck, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PackageAck message, length delimited. Does not implicitly {@link Game.PackageAck.verify|verify} messages.
         * @param message PackageAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPackageAck, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PackageAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PackageAck;

        /**
         * Decodes a PackageAck message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PackageAck;

        /**
         * Verifies a PackageAck message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserWaitOperate. */
    interface IUserWaitOperate {

        /** UserWaitOperate opCard */
        opCard?: (number|null);
    }

    /** Represents a UserWaitOperate. */
    class UserWaitOperate implements IUserWaitOperate {

        /**
         * Constructs a new UserWaitOperate.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserWaitOperate);

        /** UserWaitOperate opCard. */
        public opCard: number;

        /**
         * Creates a new UserWaitOperate instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserWaitOperate instance
         */
        public static create(properties?: Game.IUserWaitOperate): Game.UserWaitOperate;

        /**
         * Encodes the specified UserWaitOperate message. Does not implicitly {@link Game.UserWaitOperate.verify|verify} messages.
         * @param message UserWaitOperate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserWaitOperate, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserWaitOperate message, length delimited. Does not implicitly {@link Game.UserWaitOperate.verify|verify} messages.
         * @param message UserWaitOperate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserWaitOperate, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserWaitOperate;

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserWaitOperate;

        /**
         * Verifies a UserWaitOperate message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SelectGangCard. */
    interface ISelectGangCard {

        /** SelectGangCard seatId */
        seatId?: (number|null);

        /** SelectGangCard userId */
        userId?: (number|Long|null);

        /** SelectGangCard card */
        card?: (number|null);

        /** SelectGangCard cards */
        cards?: (number[]|null);
    }

    /** Represents a SelectGangCard. */
    class SelectGangCard implements ISelectGangCard {

        /**
         * Constructs a new SelectGangCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISelectGangCard);

        /** SelectGangCard seatId. */
        public seatId: number;

        /** SelectGangCard userId. */
        public userId: (number|Long);

        /** SelectGangCard card. */
        public card: number;

        /** SelectGangCard cards. */
        public cards: number[];

        /**
         * Creates a new SelectGangCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SelectGangCard instance
         */
        public static create(properties?: Game.ISelectGangCard): Game.SelectGangCard;

        /**
         * Encodes the specified SelectGangCard message. Does not implicitly {@link Game.SelectGangCard.verify|verify} messages.
         * @param message SelectGangCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISelectGangCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SelectGangCard message, length delimited. Does not implicitly {@link Game.SelectGangCard.verify|verify} messages.
         * @param message SelectGangCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISelectGangCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SelectGangCard;

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SelectGangCard;

        /**
         * Verifies a SelectGangCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GangCards. */
    interface IGangCards {

        /** GangCards cards */
        cards?: (number[]|null);
    }

    /** Represents a GangCards. */
    class GangCards implements IGangCards {

        /**
         * Constructs a new GangCards.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IGangCards);

        /** GangCards cards. */
        public cards: number[];

        /**
         * Creates a new GangCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GangCards instance
         */
        public static create(properties?: Game.IGangCards): Game.GangCards;

        /**
         * Encodes the specified GangCards message. Does not implicitly {@link Game.GangCards.verify|verify} messages.
         * @param message GangCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IGangCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GangCards message, length delimited. Does not implicitly {@link Game.GangCards.verify|verify} messages.
         * @param message GangCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IGangCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GangCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.GangCards;

        /**
         * Decodes a GangCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.GangCards;

        /**
         * Verifies a GangCards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a Gang. */
    interface IGang {

        /** Gang seatId */
        seatId?: (number|null);

        /** Gang userId */
        userId?: (number|Long|null);

        /** Gang opCode */
        opCode?: (number|Long|null);

        /** Gang cardSeatId */
        cardSeatId?: (number|null);

        /** Gang cardUserId */
        cardUserId?: (number|Long|null);

        /** Gang gangMoney */
        gangMoney?: ((number|Long)[]|null);
    }

    /** Represents a Gang. */
    class Gang implements IGang {

        /**
         * Constructs a new Gang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IGang);

        /** Gang seatId. */
        public seatId: number;

        /** Gang userId. */
        public userId: (number|Long);

        /** Gang opCode. */
        public opCode: (number|Long);

        /** Gang cardSeatId. */
        public cardSeatId: number;

        /** Gang cardUserId. */
        public cardUserId: (number|Long);

        /** Gang gangMoney. */
        public gangMoney: (number|Long)[];

        /**
         * Creates a new Gang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Gang instance
         */
        public static create(properties?: Game.IGang): Game.Gang;

        /**
         * Encodes the specified Gang message. Does not implicitly {@link Game.Gang.verify|verify} messages.
         * @param message Gang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IGang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Gang message, length delimited. Does not implicitly {@link Game.Gang.verify|verify} messages.
         * @param message Gang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IGang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Gang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.Gang;

        /**
         * Decodes a Gang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.Gang;

        /**
         * Verifies a Gang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FenZhang. */
    interface IFenZhang {

        /** FenZhang seatId */
        seatId?: (number|null);

        /** FenZhang userId */
        userId?: (number|Long|null);

        /** FenZhang cards */
        cards?: (number[]|null);

        /** FenZhang opGroups */
        opGroups?: (Common.IOpGroup[]|null);
    }

    /** Represents a FenZhang. */
    class FenZhang implements IFenZhang {

        /**
         * Constructs a new FenZhang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFenZhang);

        /** FenZhang seatId. */
        public seatId: number;

        /** FenZhang userId. */
        public userId: (number|Long);

        /** FenZhang cards. */
        public cards: number[];

        /** FenZhang opGroups. */
        public opGroups: Common.IOpGroup[];

        /**
         * Creates a new FenZhang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FenZhang instance
         */
        public static create(properties?: Game.IFenZhang): Game.FenZhang;

        /**
         * Encodes the specified FenZhang message. Does not implicitly {@link Game.FenZhang.verify|verify} messages.
         * @param message FenZhang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFenZhang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FenZhang message, length delimited. Does not implicitly {@link Game.FenZhang.verify|verify} messages.
         * @param message FenZhang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFenZhang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FenZhang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FenZhang;

        /**
         * Decodes a FenZhang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FenZhang;

        /**
         * Verifies a FenZhang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserPaoQian. */
    interface IUserPaoQian {

        /** UserPaoQian seatId */
        seatId?: (number|null);

        /** UserPaoQian userId */
        userId?: (number|Long|null);

        /** UserPaoQian option */
        option?: (number|null);
    }

    /** Represents a UserPaoQian. */
    class UserPaoQian implements IUserPaoQian {

        /**
         * Constructs a new UserPaoQian.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserPaoQian);

        /** UserPaoQian seatId. */
        public seatId: number;

        /** UserPaoQian userId. */
        public userId: (number|Long);

        /** UserPaoQian option. */
        public option: number;

        /**
         * Creates a new UserPaoQian instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserPaoQian instance
         */
        public static create(properties?: Game.IUserPaoQian): Game.UserPaoQian;

        /**
         * Encodes the specified UserPaoQian message. Does not implicitly {@link Game.UserPaoQian.verify|verify} messages.
         * @param message UserPaoQian message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserPaoQian, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserPaoQian message, length delimited. Does not implicitly {@link Game.UserPaoQian.verify|verify} messages.
         * @param message UserPaoQian message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserPaoQian, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserPaoQian;

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserPaoQian;

        /**
         * Verifies a UserPaoQian message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PaoQianOption. */
    interface IPaoQianOption {

        /** PaoQianOption options */
        options?: (number[]|null);

        /** PaoQianOption limit */
        limit?: (number[]|null);
    }

    /** Represents a PaoQianOption. */
    class PaoQianOption implements IPaoQianOption {

        /**
         * Constructs a new PaoQianOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPaoQianOption);

        /** PaoQianOption options. */
        public options: number[];

        /** PaoQianOption limit. */
        public limit: number[];

        /**
         * Creates a new PaoQianOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PaoQianOption instance
         */
        public static create(properties?: Game.IPaoQianOption): Game.PaoQianOption;

        /**
         * Encodes the specified PaoQianOption message. Does not implicitly {@link Game.PaoQianOption.verify|verify} messages.
         * @param message PaoQianOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPaoQianOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PaoQianOption message, length delimited. Does not implicitly {@link Game.PaoQianOption.verify|verify} messages.
         * @param message PaoQianOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPaoQianOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PaoQianOption;

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PaoQianOption;

        /**
         * Verifies a PaoQianOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserDingQue. */
    interface IUserDingQue {

        /** UserDingQue seatId */
        seatId?: (number|null);

        /** UserDingQue userId */
        userId?: (number|Long|null);

        /** UserDingQue option */
        option?: (number|null);

        /** UserDingQue selectFeiQue */
        selectFeiQue?: (number|null);
    }

    /** Represents a UserDingQue. */
    class UserDingQue implements IUserDingQue {

        /**
         * Constructs a new UserDingQue.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserDingQue);

        /** UserDingQue seatId. */
        public seatId: number;

        /** UserDingQue userId. */
        public userId: (number|Long);

        /** UserDingQue option. */
        public option: number;

        /** UserDingQue selectFeiQue. */
        public selectFeiQue: number;

        /**
         * Creates a new UserDingQue instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserDingQue instance
         */
        public static create(properties?: Game.IUserDingQue): Game.UserDingQue;

        /**
         * Encodes the specified UserDingQue message. Does not implicitly {@link Game.UserDingQue.verify|verify} messages.
         * @param message UserDingQue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserDingQue, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserDingQue message, length delimited. Does not implicitly {@link Game.UserDingQue.verify|verify} messages.
         * @param message UserDingQue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserDingQue, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserDingQue message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserDingQue;

        /**
         * Decodes a UserDingQue message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserDingQue;

        /**
         * Verifies a UserDingQue message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DingQueResult. */
    interface IDingQueResult {

        /** DingQueResult queData */
        queData?: (Game.IUserDingQue[]|null);
    }

    /** Represents a DingQueResult. */
    class DingQueResult implements IDingQueResult {

        /**
         * Constructs a new DingQueResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDingQueResult);

        /** DingQueResult queData. */
        public queData: Game.IUserDingQue[];

        /**
         * Creates a new DingQueResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DingQueResult instance
         */
        public static create(properties?: Game.IDingQueResult): Game.DingQueResult;

        /**
         * Encodes the specified DingQueResult message. Does not implicitly {@link Game.DingQueResult.verify|verify} messages.
         * @param message DingQueResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDingQueResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DingQueResult message, length delimited. Does not implicitly {@link Game.DingQueResult.verify|verify} messages.
         * @param message DingQueResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDingQueResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DingQueResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DingQueResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DingQueResult;

        /**
         * Decodes a DingQueResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DingQueResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DingQueResult;

        /**
         * Verifies a DingQueResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DingQueOption. */
    interface IDingQueOption {

        /** DingQueOption options */
        options?: (number[]|null);

        /** DingQueOption suggestion */
        suggestion?: (number[]|null);
    }

    /** Represents a DingQueOption. */
    class DingQueOption implements IDingQueOption {

        /**
         * Constructs a new DingQueOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDingQueOption);

        /** DingQueOption options. */
        public options: number[];

        /** DingQueOption suggestion. */
        public suggestion: number[];

        /**
         * Creates a new DingQueOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DingQueOption instance
         */
        public static create(properties?: Game.IDingQueOption): Game.DingQueOption;

        /**
         * Encodes the specified DingQueOption message. Does not implicitly {@link Game.DingQueOption.verify|verify} messages.
         * @param message DingQueOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDingQueOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DingQueOption message, length delimited. Does not implicitly {@link Game.DingQueOption.verify|verify} messages.
         * @param message DingQueOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDingQueOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DingQueOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DingQueOption;

        /**
         * Decodes a DingQueOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DingQueOption;

        /**
         * Verifies a DingQueOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FanPiGuOption. */
    interface IFanPiGuOption {

        /** FanPiGuOption cards */
        cards?: (number[]|null);
    }

    /** Represents a FanPiGuOption. */
    class FanPiGuOption implements IFanPiGuOption {

        /**
         * Constructs a new FanPiGuOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFanPiGuOption);

        /** FanPiGuOption cards. */
        public cards: number[];

        /**
         * Creates a new FanPiGuOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FanPiGuOption instance
         */
        public static create(properties?: Game.IFanPiGuOption): Game.FanPiGuOption;

        /**
         * Encodes the specified FanPiGuOption message. Does not implicitly {@link Game.FanPiGuOption.verify|verify} messages.
         * @param message FanPiGuOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFanPiGuOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FanPiGuOption message, length delimited. Does not implicitly {@link Game.FanPiGuOption.verify|verify} messages.
         * @param message FanPiGuOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFanPiGuOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FanPiGuOption;

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FanPiGuOption;

        /**
         * Verifies a FanPiGuOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FixLaizi. */
    interface IFixLaizi {

        /** FixLaizi bankSeatId */
        bankSeatId?: (number|null);

        /** FixLaizi dices */
        dices?: (number[]|null);

        /** FixLaizi fanCard */
        fanCard?: (number[]|null);

        /** FixLaizi laizi */
        laizi?: (number[]|null);

        /** FixLaizi laiziA */
        laiziA?: (number[]|null);

        /** FixLaizi laiziB */
        laiziB?: (number[]|null);
    }

    /** Represents a FixLaizi. */
    class FixLaizi implements IFixLaizi {

        /**
         * Constructs a new FixLaizi.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFixLaizi);

        /** FixLaizi bankSeatId. */
        public bankSeatId: number;

        /** FixLaizi dices. */
        public dices: number[];

        /** FixLaizi fanCard. */
        public fanCard: number[];

        /** FixLaizi laizi. */
        public laizi: number[];

        /** FixLaizi laiziA. */
        public laiziA: number[];

        /** FixLaizi laiziB. */
        public laiziB: number[];

        /**
         * Creates a new FixLaizi instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FixLaizi instance
         */
        public static create(properties?: Game.IFixLaizi): Game.FixLaizi;

        /**
         * Encodes the specified FixLaizi message. Does not implicitly {@link Game.FixLaizi.verify|verify} messages.
         * @param message FixLaizi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFixLaizi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FixLaizi message, length delimited. Does not implicitly {@link Game.FixLaizi.verify|verify} messages.
         * @param message FixLaizi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFixLaizi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FixLaizi message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FixLaizi;

        /**
         * Decodes a FixLaizi message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FixLaizi;

        /**
         * Verifies a FixLaizi message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a CouZhuang. */
    interface ICouZhuang {

        /** CouZhuang card */
        card?: (number|null);
    }

    /** Represents a CouZhuang. */
    class CouZhuang implements ICouZhuang {

        /**
         * Constructs a new CouZhuang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ICouZhuang);

        /** CouZhuang card. */
        public card: number;

        /**
         * Creates a new CouZhuang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CouZhuang instance
         */
        public static create(properties?: Game.ICouZhuang): Game.CouZhuang;

        /**
         * Encodes the specified CouZhuang message. Does not implicitly {@link Game.CouZhuang.verify|verify} messages.
         * @param message CouZhuang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ICouZhuang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified CouZhuang message, length delimited. Does not implicitly {@link Game.CouZhuang.verify|verify} messages.
         * @param message CouZhuang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ICouZhuang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a CouZhuang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.CouZhuang;

        /**
         * Decodes a CouZhuang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.CouZhuang;

        /**
         * Verifies a CouZhuang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FoldCard. */
    interface IFoldCard {

        /** FoldCard cards */
        cards?: (number[]|null);

        /** FoldCard seatId */
        seatId?: (number|null);
    }

    /** Represents a FoldCard. */
    class FoldCard implements IFoldCard {

        /**
         * Constructs a new FoldCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFoldCard);

        /** FoldCard cards. */
        public cards: number[];

        /** FoldCard seatId. */
        public seatId: number;

        /**
         * Creates a new FoldCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FoldCard instance
         */
        public static create(properties?: Game.IFoldCard): Game.FoldCard;

        /**
         * Encodes the specified FoldCard message. Does not implicitly {@link Game.FoldCard.verify|verify} messages.
         * @param message FoldCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFoldCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FoldCard message, length delimited. Does not implicitly {@link Game.FoldCard.verify|verify} messages.
         * @param message FoldCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFoldCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FoldCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FoldCard;

        /**
         * Decodes a FoldCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FoldCard;

        /**
         * Verifies a FoldCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ChouJiangCards. */
    interface IChouJiangCards {

        /** ChouJiangCards cards */
        cards?: (number[]|null);
    }

    /** Represents a ChouJiangCards. */
    class ChouJiangCards implements IChouJiangCards {

        /**
         * Constructs a new ChouJiangCards.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IChouJiangCards);

        /** ChouJiangCards cards. */
        public cards: number[];

        /**
         * Creates a new ChouJiangCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChouJiangCards instance
         */
        public static create(properties?: Game.IChouJiangCards): Game.ChouJiangCards;

        /**
         * Encodes the specified ChouJiangCards message. Does not implicitly {@link Game.ChouJiangCards.verify|verify} messages.
         * @param message ChouJiangCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IChouJiangCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ChouJiangCards message, length delimited. Does not implicitly {@link Game.ChouJiangCards.verify|verify} messages.
         * @param message ChouJiangCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IChouJiangCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ChouJiangCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChouJiangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ChouJiangCards;

        /**
         * Decodes a ChouJiangCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChouJiangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ChouJiangCards;

        /**
         * Verifies a ChouJiangCards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BuHua. */
    interface IBuHua {

        /** BuHua seatId */
        seatId?: (number|null);

        /** BuHua huaCards */
        huaCards?: (number[]|null);

        /** BuHua newCards */
        newCards?: (number[]|null);

        /** BuHua newHuaCards */
        newHuaCards?: (number[]|null);

        /** BuHua isHuang */
        isHuang?: (number|null);
    }

    /** Represents a BuHua. */
    class BuHua implements IBuHua {

        /**
         * Constructs a new BuHua.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IBuHua);

        /** BuHua seatId. */
        public seatId: number;

        /** BuHua huaCards. */
        public huaCards: number[];

        /** BuHua newCards. */
        public newCards: number[];

        /** BuHua newHuaCards. */
        public newHuaCards: number[];

        /** BuHua isHuang. */
        public isHuang: number;

        /**
         * Creates a new BuHua instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BuHua instance
         */
        public static create(properties?: Game.IBuHua): Game.BuHua;

        /**
         * Encodes the specified BuHua message. Does not implicitly {@link Game.BuHua.verify|verify} messages.
         * @param message BuHua message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IBuHua, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BuHua message, length delimited. Does not implicitly {@link Game.BuHua.verify|verify} messages.
         * @param message BuHua message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IBuHua, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BuHua message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.BuHua;

        /**
         * Decodes a BuHua message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.BuHua;

        /**
         * Verifies a BuHua message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an ExChangeCardOption. */
    interface IExChangeCardOption {

        /** ExChangeCardOption cardList */
        cardList?: (number[]|null);
    }

    /** Represents an ExChangeCardOption. */
    class ExChangeCardOption implements IExChangeCardOption {

        /**
         * Constructs a new ExChangeCardOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IExChangeCardOption);

        /** ExChangeCardOption cardList. */
        public cardList: number[];

        /**
         * Creates a new ExChangeCardOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ExChangeCardOption instance
         */
        public static create(properties?: Game.IExChangeCardOption): Game.ExChangeCardOption;

        /**
         * Encodes the specified ExChangeCardOption message. Does not implicitly {@link Game.ExChangeCardOption.verify|verify} messages.
         * @param message ExChangeCardOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IExChangeCardOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ExChangeCardOption message, length delimited. Does not implicitly {@link Game.ExChangeCardOption.verify|verify} messages.
         * @param message ExChangeCardOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IExChangeCardOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ExChangeCardOption;

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ExChangeCardOption;

        /**
         * Verifies an ExChangeCardOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserExChangeCard. */
    interface IUserExChangeCard {

        /** UserExChangeCard seatId */
        seatId?: (number|null);

        /** UserExChangeCard userId */
        userId?: (number|Long|null);

        /** UserExChangeCard cardList */
        cardList?: (number[]|null);
    }

    /** Represents a UserExChangeCard. */
    class UserExChangeCard implements IUserExChangeCard {

        /**
         * Constructs a new UserExChangeCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserExChangeCard);

        /** UserExChangeCard seatId. */
        public seatId: number;

        /** UserExChangeCard userId. */
        public userId: (number|Long);

        /** UserExChangeCard cardList. */
        public cardList: number[];

        /**
         * Creates a new UserExChangeCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserExChangeCard instance
         */
        public static create(properties?: Game.IUserExChangeCard): Game.UserExChangeCard;

        /**
         * Encodes the specified UserExChangeCard message. Does not implicitly {@link Game.UserExChangeCard.verify|verify} messages.
         * @param message UserExChangeCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserExChangeCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserExChangeCard message, length delimited. Does not implicitly {@link Game.UserExChangeCard.verify|verify} messages.
         * @param message UserExChangeCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserExChangeCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserExChangeCard;

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserExChangeCard;

        /**
         * Verifies a UserExChangeCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ShuaiQiang. */
    interface IShuaiQiang {

        /** ShuaiQiang seatId */
        seatId?: (number|null);

        /** ShuaiQiang userId */
        userId?: (number|Long|null);

        /** ShuaiQiang card */
        card?: (number|null);

        /** ShuaiQiang cardList */
        cardList?: (number[]|null);

        /** ShuaiQiang huang */
        huang?: (number|null);
    }

    /** Represents a ShuaiQiang. */
    class ShuaiQiang implements IShuaiQiang {

        /**
         * Constructs a new ShuaiQiang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IShuaiQiang);

        /** ShuaiQiang seatId. */
        public seatId: number;

        /** ShuaiQiang userId. */
        public userId: (number|Long);

        /** ShuaiQiang card. */
        public card: number;

        /** ShuaiQiang cardList. */
        public cardList: number[];

        /** ShuaiQiang huang. */
        public huang: number;

        /**
         * Creates a new ShuaiQiang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ShuaiQiang instance
         */
        public static create(properties?: Game.IShuaiQiang): Game.ShuaiQiang;

        /**
         * Encodes the specified ShuaiQiang message. Does not implicitly {@link Game.ShuaiQiang.verify|verify} messages.
         * @param message ShuaiQiang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IShuaiQiang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ShuaiQiang message, length delimited. Does not implicitly {@link Game.ShuaiQiang.verify|verify} messages.
         * @param message ShuaiQiang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IShuaiQiang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ShuaiQiang;

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ShuaiQiang;

        /**
         * Verifies a ShuaiQiang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DiTing. */
    interface IDiTing {

        /** DiTing seatId */
        seatId?: (number|null);

        /** DiTing userId */
        userId?: (number|Long|null);

        /** DiTing timePass */
        timePass?: (number|null);

        /** DiTing opGroups */
        opGroups?: (Common.IOpGroup[]|null);
    }

    /** Represents a DiTing. */
    class DiTing implements IDiTing {

        /**
         * Constructs a new DiTing.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDiTing);

        /** DiTing seatId. */
        public seatId: number;

        /** DiTing userId. */
        public userId: (number|Long);

        /** DiTing timePass. */
        public timePass: number;

        /** DiTing opGroups. */
        public opGroups: Common.IOpGroup[];

        /**
         * Creates a new DiTing instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DiTing instance
         */
        public static create(properties?: Game.IDiTing): Game.DiTing;

        /**
         * Encodes the specified DiTing message. Does not implicitly {@link Game.DiTing.verify|verify} messages.
         * @param message DiTing message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDiTing, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DiTing message, length delimited. Does not implicitly {@link Game.DiTing.verify|verify} messages.
         * @param message DiTing message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDiTing, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DiTing message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DiTing
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DiTing;

        /**
         * Decodes a DiTing message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DiTing
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DiTing;

        /**
         * Verifies a DiTing message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a WaitSomeTime. */
    interface IWaitSomeTime {

        /** WaitSomeTime seatId */
        seatId?: (number|null);

        /** WaitSomeTime userId */
        userId?: (number|Long|null);

        /** WaitSomeTime timePass */
        timePass?: (number|null);
    }

    /** Represents a WaitSomeTime. */
    class WaitSomeTime implements IWaitSomeTime {

        /**
         * Constructs a new WaitSomeTime.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IWaitSomeTime);

        /** WaitSomeTime seatId. */
        public seatId: number;

        /** WaitSomeTime userId. */
        public userId: (number|Long);

        /** WaitSomeTime timePass. */
        public timePass: number;

        /**
         * Creates a new WaitSomeTime instance using the specified properties.
         * @param [properties] Properties to set
         * @returns WaitSomeTime instance
         */
        public static create(properties?: Game.IWaitSomeTime): Game.WaitSomeTime;

        /**
         * Encodes the specified WaitSomeTime message. Does not implicitly {@link Game.WaitSomeTime.verify|verify} messages.
         * @param message WaitSomeTime message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IWaitSomeTime, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified WaitSomeTime message, length delimited. Does not implicitly {@link Game.WaitSomeTime.verify|verify} messages.
         * @param message WaitSomeTime message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IWaitSomeTime, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a WaitSomeTime message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns WaitSomeTime
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.WaitSomeTime;

        /**
         * Decodes a WaitSomeTime message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns WaitSomeTime
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.WaitSomeTime;

        /**
         * Verifies a WaitSomeTime message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a MaiDuanMenUser. */
    interface IMaiDuanMenUser {

        /** MaiDuanMenUser seatId */
        seatId?: (number|null);

        /** MaiDuanMenUser dices */
        dices?: (number[]|null);
    }

    /** Represents a MaiDuanMenUser. */
    class MaiDuanMenUser implements IMaiDuanMenUser {

        /**
         * Constructs a new MaiDuanMenUser.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IMaiDuanMenUser);

        /** MaiDuanMenUser seatId. */
        public seatId: number;

        /** MaiDuanMenUser dices. */
        public dices: number[];

        /**
         * Creates a new MaiDuanMenUser instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MaiDuanMenUser instance
         */
        public static create(properties?: Game.IMaiDuanMenUser): Game.MaiDuanMenUser;

        /**
         * Encodes the specified MaiDuanMenUser message. Does not implicitly {@link Game.MaiDuanMenUser.verify|verify} messages.
         * @param message MaiDuanMenUser message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IMaiDuanMenUser, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified MaiDuanMenUser message, length delimited. Does not implicitly {@link Game.MaiDuanMenUser.verify|verify} messages.
         * @param message MaiDuanMenUser message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IMaiDuanMenUser, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.MaiDuanMenUser;

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.MaiDuanMenUser;

        /**
         * Verifies a MaiDuanMenUser message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a MaiDuanMenResult. */
    interface IMaiDuanMenResult {

        /** MaiDuanMenResult seatId */
        seatId?: (number|null);

        /** MaiDuanMenResult option */
        option?: (number|null);
    }

    /** Represents a MaiDuanMenResult. */
    class MaiDuanMenResult implements IMaiDuanMenResult {

        /**
         * Constructs a new MaiDuanMenResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IMaiDuanMenResult);

        /** MaiDuanMenResult seatId. */
        public seatId: number;

        /** MaiDuanMenResult option. */
        public option: number;

        /**
         * Creates a new MaiDuanMenResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MaiDuanMenResult instance
         */
        public static create(properties?: Game.IMaiDuanMenResult): Game.MaiDuanMenResult;

        /**
         * Encodes the specified MaiDuanMenResult message. Does not implicitly {@link Game.MaiDuanMenResult.verify|verify} messages.
         * @param message MaiDuanMenResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IMaiDuanMenResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified MaiDuanMenResult message, length delimited. Does not implicitly {@link Game.MaiDuanMenResult.verify|verify} messages.
         * @param message MaiDuanMenResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IMaiDuanMenResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.MaiDuanMenResult;

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.MaiDuanMenResult;

        /**
         * Verifies a MaiDuanMenResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a XiaZhuOption. */
    interface IXiaZhuOption {

        /** XiaZhuOption type */
        type?: (number|null);

        /** XiaZhuOption options */
        options?: (number[]|null);

        /** XiaZhuOption limit */
        limit?: (number[]|null);

        /** XiaZhuOption limitType */
        limitType?: (number|null);
    }

    /** Represents a XiaZhuOption. */
    class XiaZhuOption implements IXiaZhuOption {

        /**
         * Constructs a new XiaZhuOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IXiaZhuOption);

        /** XiaZhuOption type. */
        public type: number;

        /** XiaZhuOption options. */
        public options: number[];

        /** XiaZhuOption limit. */
        public limit: number[];

        /** XiaZhuOption limitType. */
        public limitType: number;

        /**
         * Creates a new XiaZhuOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns XiaZhuOption instance
         */
        public static create(properties?: Game.IXiaZhuOption): Game.XiaZhuOption;

        /**
         * Encodes the specified XiaZhuOption message. Does not implicitly {@link Game.XiaZhuOption.verify|verify} messages.
         * @param message XiaZhuOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IXiaZhuOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified XiaZhuOption message, length delimited. Does not implicitly {@link Game.XiaZhuOption.verify|verify} messages.
         * @param message XiaZhuOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IXiaZhuOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a XiaZhuOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns XiaZhuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.XiaZhuOption;

        /**
         * Decodes a XiaZhuOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns XiaZhuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.XiaZhuOption;

        /**
         * Verifies a XiaZhuOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserXiaZhu. */
    interface IUserXiaZhu {

        /** UserXiaZhu seatId */
        seatId?: (number|null);

        /** UserXiaZhu option */
        option?: (number|null);

        /** UserXiaZhu theSeatId */
        theSeatId?: (number|null);

        /** UserXiaZhu type */
        type?: (number|null);
    }

    /** Represents a UserXiaZhu. */
    class UserXiaZhu implements IUserXiaZhu {

        /**
         * Constructs a new UserXiaZhu.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserXiaZhu);

        /** UserXiaZhu seatId. */
        public seatId: number;

        /** UserXiaZhu option. */
        public option: number;

        /** UserXiaZhu theSeatId. */
        public theSeatId: number;

        /** UserXiaZhu type. */
        public type: number;

        /**
         * Creates a new UserXiaZhu instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserXiaZhu instance
         */
        public static create(properties?: Game.IUserXiaZhu): Game.UserXiaZhu;

        /**
         * Encodes the specified UserXiaZhu message. Does not implicitly {@link Game.UserXiaZhu.verify|verify} messages.
         * @param message UserXiaZhu message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserXiaZhu, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserXiaZhu message, length delimited. Does not implicitly {@link Game.UserXiaZhu.verify|verify} messages.
         * @param message UserXiaZhu message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserXiaZhu, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserXiaZhu message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserXiaZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserXiaZhu;

        /**
         * Decodes a UserXiaZhu message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserXiaZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserXiaZhu;

        /**
         * Verifies a UserXiaZhu message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PlayingJiType. */
    interface IPlayingJiType {

        /** PlayingJiType type */
        type?: (number|null);

        /** PlayingJiType cardSeatId */
        cardSeatId?: (number|null);

        /** PlayingJiType doSeatId */
        doSeatId?: (number|null);

        /** PlayingJiType card */
        card?: (number|null);

        /** PlayingJiType jiType */
        jiType?: (number|null);
    }

    /** Represents a PlayingJiType. */
    class PlayingJiType implements IPlayingJiType {

        /**
         * Constructs a new PlayingJiType.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPlayingJiType);

        /** PlayingJiType type. */
        public type: number;

        /** PlayingJiType cardSeatId. */
        public cardSeatId: number;

        /** PlayingJiType doSeatId. */
        public doSeatId: number;

        /** PlayingJiType card. */
        public card: number;

        /** PlayingJiType jiType. */
        public jiType: number;

        /**
         * Creates a new PlayingJiType instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayingJiType instance
         */
        public static create(properties?: Game.IPlayingJiType): Game.PlayingJiType;

        /**
         * Encodes the specified PlayingJiType message. Does not implicitly {@link Game.PlayingJiType.verify|verify} messages.
         * @param message PlayingJiType message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPlayingJiType, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PlayingJiType message, length delimited. Does not implicitly {@link Game.PlayingJiType.verify|verify} messages.
         * @param message PlayingJiType message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPlayingJiType, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PlayingJiType message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayingJiType
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PlayingJiType;

        /**
         * Decodes a PlayingJiType message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayingJiType
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PlayingJiType;

        /**
         * Verifies a PlayingJiType message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserChaQue. */
    interface IUserChaQue {

        /** UserChaQue options */
        options?: (Game.IQueOption[]|null);
    }

    /** Represents a UserChaQue. */
    class UserChaQue implements IUserChaQue {

        /**
         * Constructs a new UserChaQue.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserChaQue);

        /** UserChaQue options. */
        public options: Game.IQueOption[];

        /**
         * Creates a new UserChaQue instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserChaQue instance
         */
        public static create(properties?: Game.IUserChaQue): Game.UserChaQue;

        /**
         * Encodes the specified UserChaQue message. Does not implicitly {@link Game.UserChaQue.verify|verify} messages.
         * @param message UserChaQue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserChaQue, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserChaQue message, length delimited. Does not implicitly {@link Game.UserChaQue.verify|verify} messages.
         * @param message UserChaQue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserChaQue, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserChaQue message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserChaQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserChaQue;

        /**
         * Decodes a UserChaQue message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserChaQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserChaQue;

        /**
         * Verifies a UserChaQue message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a QueOption. */
    interface IQueOption {

        /** QueOption isQue */
        isQue?: (number|null);

        /** QueOption seatId */
        seatId?: (number|null);
    }

    /** Represents a QueOption. */
    class QueOption implements IQueOption {

        /**
         * Constructs a new QueOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IQueOption);

        /** QueOption isQue. */
        public isQue: number;

        /** QueOption seatId. */
        public seatId: number;

        /**
         * Creates a new QueOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QueOption instance
         */
        public static create(properties?: Game.IQueOption): Game.QueOption;

        /**
         * Encodes the specified QueOption message. Does not implicitly {@link Game.QueOption.verify|verify} messages.
         * @param message QueOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IQueOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified QueOption message, length delimited. Does not implicitly {@link Game.QueOption.verify|verify} messages.
         * @param message QueOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IQueOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a QueOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns QueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.QueOption;

        /**
         * Decodes a QueOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns QueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.QueOption;

        /**
         * Verifies a QueOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a fanCardData. */
    interface IfanCardData {

        /** fanCardData card */
        card?: (number|null);

        /** fanCardData shangCard */
        shangCard?: (number|null);

        /** fanCardData xiaCard */
        xiaCard?: (number|null);

        /** fanCardData jiTypeName */
        jiTypeName?: (string|null);
    }

    /** Represents a fanCardData. */
    class fanCardData implements IfanCardData {

        /**
         * Constructs a new fanCardData.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IfanCardData);

        /** fanCardData card. */
        public card: number;

        /** fanCardData shangCard. */
        public shangCard: number;

        /** fanCardData xiaCard. */
        public xiaCard: number;

        /** fanCardData jiTypeName. */
        public jiTypeName: string;

        /**
         * Creates a new fanCardData instance using the specified properties.
         * @param [properties] Properties to set
         * @returns fanCardData instance
         */
        public static create(properties?: Game.IfanCardData): Game.fanCardData;

        /**
         * Encodes the specified fanCardData message. Does not implicitly {@link Game.fanCardData.verify|verify} messages.
         * @param message fanCardData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IfanCardData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified fanCardData message, length delimited. Does not implicitly {@link Game.fanCardData.verify|verify} messages.
         * @param message fanCardData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IfanCardData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a fanCardData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns fanCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.fanCardData;

        /**
         * Decodes a fanCardData message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns fanCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.fanCardData;

        /**
         * Verifies a fanCardData message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a jiCardData. */
    interface IjiCardData {

        /** jiCardData cards */
        cards?: (number[]|null);

        /** jiCardData settleType */
        settleType?: (string|null);
    }

    /** Represents a jiCardData. */
    class jiCardData implements IjiCardData {

        /**
         * Constructs a new jiCardData.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IjiCardData);

        /** jiCardData cards. */
        public cards: number[];

        /** jiCardData settleType. */
        public settleType: string;

        /**
         * Creates a new jiCardData instance using the specified properties.
         * @param [properties] Properties to set
         * @returns jiCardData instance
         */
        public static create(properties?: Game.IjiCardData): Game.jiCardData;

        /**
         * Encodes the specified jiCardData message. Does not implicitly {@link Game.jiCardData.verify|verify} messages.
         * @param message jiCardData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IjiCardData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified jiCardData message, length delimited. Does not implicitly {@link Game.jiCardData.verify|verify} messages.
         * @param message jiCardData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IjiCardData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a jiCardData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns jiCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.jiCardData;

        /**
         * Decodes a jiCardData message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns jiCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.jiCardData;

        /**
         * Verifies a jiCardData message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ZhuoJi. */
    interface IZhuoJi {

        /** ZhuoJi fanCardData */
        fanCardData?: (Game.IfanCardData|null);

        /** ZhuoJi jiCardData */
        jiCardData?: (Game.IjiCardData[]|null);
    }

    /** Represents a ZhuoJi. */
    class ZhuoJi implements IZhuoJi {

        /**
         * Constructs a new ZhuoJi.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IZhuoJi);

        /** ZhuoJi fanCardData. */
        public fanCardData?: (Game.IfanCardData|null);

        /** ZhuoJi jiCardData. */
        public jiCardData: Game.IjiCardData[];

        /**
         * Creates a new ZhuoJi instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ZhuoJi instance
         */
        public static create(properties?: Game.IZhuoJi): Game.ZhuoJi;

        /**
         * Encodes the specified ZhuoJi message. Does not implicitly {@link Game.ZhuoJi.verify|verify} messages.
         * @param message ZhuoJi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IZhuoJi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ZhuoJi message, length delimited. Does not implicitly {@link Game.ZhuoJi.verify|verify} messages.
         * @param message ZhuoJi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IZhuoJi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ZhuoJi message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ZhuoJi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ZhuoJi;

        /**
         * Decodes a ZhuoJi message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ZhuoJi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ZhuoJi;

        /**
         * Verifies a ZhuoJi message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a LuaError. */
    interface ILuaError {

        /** LuaError errCode */
        errCode?: (number|null);

        /** LuaError msg */
        msg?: (string|null);
    }

    /** Represents a LuaError. */
    class LuaError implements ILuaError {

        /**
         * Constructs a new LuaError.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ILuaError);

        /** LuaError errCode. */
        public errCode: number;

        /** LuaError msg. */
        public msg: string;

        /**
         * Creates a new LuaError instance using the specified properties.
         * @param [properties] Properties to set
         * @returns LuaError instance
         */
        public static create(properties?: Game.ILuaError): Game.LuaError;

        /**
         * Encodes the specified LuaError message. Does not implicitly {@link Game.LuaError.verify|verify} messages.
         * @param message LuaError message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ILuaError, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified LuaError message, length delimited. Does not implicitly {@link Game.LuaError.verify|verify} messages.
         * @param message LuaError message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ILuaError, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a LuaError message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns LuaError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.LuaError;

        /**
         * Decodes a LuaError message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns LuaError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.LuaError;

        /**
         * Verifies a LuaError message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a Test. */
    interface ITest {

        /** Test cmd */
        cmd?: (number|null);
    }

    /** Represents a Test. */
    class Test implements ITest {

        /**
         * Constructs a new Test.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ITest);

        /** Test cmd. */
        public cmd: number;

        /**
         * Creates a new Test instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Test instance
         */
        public static create(properties?: Game.ITest): Game.Test;

        /**
         * Encodes the specified Test message. Does not implicitly {@link Game.Test.verify|verify} messages.
         * @param message Test message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ITest, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Test message, length delimited. Does not implicitly {@link Game.Test.verify|verify} messages.
         * @param message Test message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ITest, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Test message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Test
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.Test;

        /**
         * Decodes a Test message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Test
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.Test;

        /**
         * Verifies a Test message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FanInfo. */
    interface IFanInfo {

        /** FanInfo type */
        type?: (number|null);

        /** FanInfo fan */
        fan?: (string|null);

        /** FanInfo fanName */
        fanName?: (string|null);

        /** FanInfo paixingId */
        paixingId?: (string|null);

        /** FanInfo isBigAnim */
        isBigAnim?: (number|null);

        /** FanInfo isTitle */
        isTitle?: (number|null);

        /** FanInfo time */
        time?: (number|null);

        /** FanInfo fanInt */
        fanInt?: (number|null);

        /** FanInfo paixingIdInt */
        paixingIdInt?: (number|null);
    }

    /** Represents a FanInfo. */
    class FanInfo implements IFanInfo {

        /**
         * Constructs a new FanInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFanInfo);

        /** FanInfo type. */
        public type: number;

        /** FanInfo fan. */
        public fan: string;

        /** FanInfo fanName. */
        public fanName: string;

        /** FanInfo paixingId. */
        public paixingId: string;

        /** FanInfo isBigAnim. */
        public isBigAnim: number;

        /** FanInfo isTitle. */
        public isTitle: number;

        /** FanInfo time. */
        public time: number;

        /** FanInfo fanInt. */
        public fanInt: number;

        /** FanInfo paixingIdInt. */
        public paixingIdInt: number;

        /**
         * Creates a new FanInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FanInfo instance
         */
        public static create(properties?: Game.IFanInfo): Game.FanInfo;

        /**
         * Encodes the specified FanInfo message. Does not implicitly {@link Game.FanInfo.verify|verify} messages.
         * @param message FanInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFanInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FanInfo message, length delimited. Does not implicitly {@link Game.FanInfo.verify|verify} messages.
         * @param message FanInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFanInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FanInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FanInfo;

        /**
         * Decodes a FanInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FanInfo;

        /**
         * Verifies a FanInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a StampInfo. */
    interface IStampInfo {

        /** StampInfo stampName */
        stampName?: (string|null);

        /** StampInfo isStamp */
        isStamp?: (boolean|null);
    }

    /** Represents a StampInfo. */
    class StampInfo implements IStampInfo {

        /**
         * Constructs a new StampInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IStampInfo);

        /** StampInfo stampName. */
        public stampName: string;

        /** StampInfo isStamp. */
        public isStamp: boolean;

        /**
         * Creates a new StampInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns StampInfo instance
         */
        public static create(properties?: Game.IStampInfo): Game.StampInfo;

        /**
         * Encodes the specified StampInfo message. Does not implicitly {@link Game.StampInfo.verify|verify} messages.
         * @param message StampInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IStampInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified StampInfo message, length delimited. Does not implicitly {@link Game.StampInfo.verify|verify} messages.
         * @param message StampInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IStampInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a StampInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns StampInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.StampInfo;

        /**
         * Decodes a StampInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns StampInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.StampInfo;

        /**
         * Verifies a StampInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a TotalInfo. */
    interface ITotalInfo {

        /** TotalInfo turnExp */
        turnExp?: (number|Long|null);

        /** TotalInfo winMoney */
        winMoney?: (number|Long|null);

        /** TotalInfo turnMoney */
        turnMoney?: (number|Long|null);

        /** TotalInfo isBroked */
        isBroked?: (number|null);

        /** TotalInfo isLessWin */
        isLessWin?: (number|null);

        /** TotalInfo nMoney */
        nMoney?: (number|null);

        /** TotalInfo strUserInfo */
        strUserInfo?: (string|null);

        /** TotalInfo totalFan */
        totalFan?: (number|Long|null);

        /** TotalInfo totalBei */
        totalBei?: (number|Long|null);

        /** TotalInfo bWin */
        bWin?: (number|null);

        /** TotalInfo userId */
        userId?: (number|Long|null);

        /** TotalInfo stampInfo */
        stampInfo?: (Game.IStampInfo[]|null);

        /** TotalInfo totalFanStr */
        totalFanStr?: (string|null);

        /** TotalInfo isYouJiao */
        isYouJiao?: (number|null);
    }

    /** Represents a TotalInfo. */
    class TotalInfo implements ITotalInfo {

        /**
         * Constructs a new TotalInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ITotalInfo);

        /** TotalInfo turnExp. */
        public turnExp: (number|Long);

        /** TotalInfo winMoney. */
        public winMoney: (number|Long);

        /** TotalInfo turnMoney. */
        public turnMoney: (number|Long);

        /** TotalInfo isBroked. */
        public isBroked: number;

        /** TotalInfo isLessWin. */
        public isLessWin: number;

        /** TotalInfo nMoney. */
        public nMoney: number;

        /** TotalInfo strUserInfo. */
        public strUserInfo: string;

        /** TotalInfo totalFan. */
        public totalFan: (number|Long);

        /** TotalInfo totalBei. */
        public totalBei: (number|Long);

        /** TotalInfo bWin. */
        public bWin: number;

        /** TotalInfo userId. */
        public userId: (number|Long);

        /** TotalInfo stampInfo. */
        public stampInfo: Game.IStampInfo[];

        /** TotalInfo totalFanStr. */
        public totalFanStr: string;

        /** TotalInfo isYouJiao. */
        public isYouJiao: number;

        /**
         * Creates a new TotalInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TotalInfo instance
         */
        public static create(properties?: Game.ITotalInfo): Game.TotalInfo;

        /**
         * Encodes the specified TotalInfo message. Does not implicitly {@link Game.TotalInfo.verify|verify} messages.
         * @param message TotalInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ITotalInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified TotalInfo message, length delimited. Does not implicitly {@link Game.TotalInfo.verify|verify} messages.
         * @param message TotalInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ITotalInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a TotalInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TotalInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.TotalInfo;

        /**
         * Decodes a TotalInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TotalInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.TotalInfo;

        /**
         * Verifies a TotalInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleFanExtendInfo. */
    interface ISettleFanExtendInfo {

        /** SettleFanExtendInfo fanInfo */
        fanInfo?: (Game.IFanInfo[]|null);

        /** SettleFanExtendInfo totalFan */
        totalFan?: (number|null);

        /** SettleFanExtendInfo fengDingFan */
        fengDingFan?: (number|null);

        /** SettleFanExtendInfo totalFanStr */
        totalFanStr?: (string|null);
    }

    /** Represents a SettleFanExtendInfo. */
    class SettleFanExtendInfo implements ISettleFanExtendInfo {

        /**
         * Constructs a new SettleFanExtendInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISettleFanExtendInfo);

        /** SettleFanExtendInfo fanInfo. */
        public fanInfo: Game.IFanInfo[];

        /** SettleFanExtendInfo totalFan. */
        public totalFan: number;

        /** SettleFanExtendInfo fengDingFan. */
        public fengDingFan: number;

        /** SettleFanExtendInfo totalFanStr. */
        public totalFanStr: string;

        /**
         * Creates a new SettleFanExtendInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleFanExtendInfo instance
         */
        public static create(properties?: Game.ISettleFanExtendInfo): Game.SettleFanExtendInfo;

        /**
         * Encodes the specified SettleFanExtendInfo message. Does not implicitly {@link Game.SettleFanExtendInfo.verify|verify} messages.
         * @param message SettleFanExtendInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISettleFanExtendInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleFanExtendInfo message, length delimited. Does not implicitly {@link Game.SettleFanExtendInfo.verify|verify} messages.
         * @param message SettleFanExtendInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISettleFanExtendInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleFanExtendInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleFanExtendInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SettleFanExtendInfo;

        /**
         * Decodes a SettleFanExtendInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleFanExtendInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SettleFanExtendInfo;

        /**
         * Verifies a SettleFanExtendInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleMoneyItem. */
    interface ISettleMoneyItem {

        /** SettleMoneyItem name */
        name?: (string|null);

        /** SettleMoneyItem p2pMoney */
        p2pMoney?: ((number|Long)[]|null);

        /** SettleMoneyItem fanExtendInfo */
        fanExtendInfo?: (Game.ISettleFanExtendInfo[]|null);

        /** SettleMoneyItem winSeatId */
        winSeatId?: (number|null);

        /** SettleMoneyItem paoSeatId */
        paoSeatId?: (number|null);

        /** SettleMoneyItem opcode */
        opcode?: (number|null);

        /** SettleMoneyItem extendInfo */
        extendInfo?: (string|null);

        /** SettleMoneyItem huCard */
        huCard?: (number|null);

        /** SettleMoneyItem LessWinList */
        LessWinList?: (number[]|null);

        /** SettleMoneyItem BrokedList */
        BrokedList?: (number[]|null);
    }

    /** Represents a SettleMoneyItem. */
    class SettleMoneyItem implements ISettleMoneyItem {

        /**
         * Constructs a new SettleMoneyItem.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISettleMoneyItem);

        /** SettleMoneyItem name. */
        public name: string;

        /** SettleMoneyItem p2pMoney. */
        public p2pMoney: (number|Long)[];

        /** SettleMoneyItem fanExtendInfo. */
        public fanExtendInfo: Game.ISettleFanExtendInfo[];

        /** SettleMoneyItem winSeatId. */
        public winSeatId: number;

        /** SettleMoneyItem paoSeatId. */
        public paoSeatId: number;

        /** SettleMoneyItem opcode. */
        public opcode: number;

        /** SettleMoneyItem extendInfo. */
        public extendInfo: string;

        /** SettleMoneyItem huCard. */
        public huCard: number;

        /** SettleMoneyItem LessWinList. */
        public LessWinList: number[];

        /** SettleMoneyItem BrokedList. */
        public BrokedList: number[];

        /**
         * Creates a new SettleMoneyItem instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleMoneyItem instance
         */
        public static create(properties?: Game.ISettleMoneyItem): Game.SettleMoneyItem;

        /**
         * Encodes the specified SettleMoneyItem message. Does not implicitly {@link Game.SettleMoneyItem.verify|verify} messages.
         * @param message SettleMoneyItem message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISettleMoneyItem, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleMoneyItem message, length delimited. Does not implicitly {@link Game.SettleMoneyItem.verify|verify} messages.
         * @param message SettleMoneyItem message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISettleMoneyItem, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleMoneyItem message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleMoneyItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SettleMoneyItem;

        /**
         * Decodes a SettleMoneyItem message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleMoneyItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SettleMoneyItem;

        /**
         * Verifies a SettleMoneyItem message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleModel. */
    interface ISettleModel {

        /** SettleModel moneyItemList */
        moneyItemList?: (Game.ISettleMoneyItem[]|null);

        /** SettleModel totalInfo */
        totalInfo?: (Game.ITotalInfo[]|null);
    }

    /** Represents a SettleModel. */
    class SettleModel implements ISettleModel {

        /**
         * Constructs a new SettleModel.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISettleModel);

        /** SettleModel moneyItemList. */
        public moneyItemList: Game.ISettleMoneyItem[];

        /** SettleModel totalInfo. */
        public totalInfo: Game.ITotalInfo[];

        /**
         * Creates a new SettleModel instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleModel instance
         */
        public static create(properties?: Game.ISettleModel): Game.SettleModel;

        /**
         * Encodes the specified SettleModel message. Does not implicitly {@link Game.SettleModel.verify|verify} messages.
         * @param message SettleModel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISettleModel, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleModel message, length delimited. Does not implicitly {@link Game.SettleModel.verify|verify} messages.
         * @param message SettleModel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISettleModel, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleModel message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SettleModel;

        /**
         * Decodes a SettleModel message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SettleModel;

        /**
         * Verifies a SettleModel message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleItem. */
    interface ISettleItem {

        /** SettleItem settleType */
        settleType?: (string|null);

        /** SettleItem settleModel */
        settleModel?: (Game.ISettleModel|null);

        /** SettleItem isShowGameOver */
        isShowGameOver?: (number|null);

        /** SettleItem isBaoSanJia */
        isBaoSanJia?: (boolean|null);

        /** SettleItem jiesuanCustomData */
        jiesuanCustomData?: (string|null);
    }

    /** Represents a SettleItem. */
    class SettleItem implements ISettleItem {

        /**
         * Constructs a new SettleItem.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISettleItem);

        /** SettleItem settleType. */
        public settleType: string;

        /** SettleItem settleModel. */
        public settleModel?: (Game.ISettleModel|null);

        /** SettleItem isShowGameOver. */
        public isShowGameOver: number;

        /** SettleItem isBaoSanJia. */
        public isBaoSanJia: boolean;

        /** SettleItem jiesuanCustomData. */
        public jiesuanCustomData: string;

        /**
         * Creates a new SettleItem instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleItem instance
         */
        public static create(properties?: Game.ISettleItem): Game.SettleItem;

        /**
         * Encodes the specified SettleItem message. Does not implicitly {@link Game.SettleItem.verify|verify} messages.
         * @param message SettleItem message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISettleItem, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleItem message, length delimited. Does not implicitly {@link Game.SettleItem.verify|verify} messages.
         * @param message SettleItem message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISettleItem, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleItem message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SettleItem;

        /**
         * Decodes a SettleItem message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SettleItem;

        /**
         * Verifies a SettleItem message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HandCards. */
    interface IHandCards {

        /** HandCards handCards */
        handCards?: (Game.IHandCard[]|null);

        /** HandCards huInfo */
        huInfo?: (Common.IHuSeatInfo[]|null);
    }

    /** Represents a HandCards. */
    class HandCards implements IHandCards {

        /**
         * Constructs a new HandCards.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IHandCards);

        /** HandCards handCards. */
        public handCards: Game.IHandCard[];

        /** HandCards huInfo. */
        public huInfo: Common.IHuSeatInfo[];

        /**
         * Creates a new HandCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HandCards instance
         */
        public static create(properties?: Game.IHandCards): Game.HandCards;

        /**
         * Encodes the specified HandCards message. Does not implicitly {@link Game.HandCards.verify|verify} messages.
         * @param message HandCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IHandCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HandCards message, length delimited. Does not implicitly {@link Game.HandCards.verify|verify} messages.
         * @param message HandCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IHandCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HandCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.HandCards;

        /**
         * Decodes a HandCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.HandCards;

        /**
         * Verifies a HandCards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ZhongJiangInfo. */
    interface IZhongJiangInfo {

        /** ZhongJiangInfo cardList */
        cardList?: ((number|Long)[]|null);

        /** ZhongJiangInfo seatId */
        seatId?: (number|null);

        /** ZhongJiangInfo jiangValue */
        jiangValue?: (number|null);
    }

    /** Represents a ZhongJiangInfo. */
    class ZhongJiangInfo implements IZhongJiangInfo {

        /**
         * Constructs a new ZhongJiangInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IZhongJiangInfo);

        /** ZhongJiangInfo cardList. */
        public cardList: (number|Long)[];

        /** ZhongJiangInfo seatId. */
        public seatId: number;

        /** ZhongJiangInfo jiangValue. */
        public jiangValue: number;

        /**
         * Creates a new ZhongJiangInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ZhongJiangInfo instance
         */
        public static create(properties?: Game.IZhongJiangInfo): Game.ZhongJiangInfo;

        /**
         * Encodes the specified ZhongJiangInfo message. Does not implicitly {@link Game.ZhongJiangInfo.verify|verify} messages.
         * @param message ZhongJiangInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IZhongJiangInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ZhongJiangInfo message, length delimited. Does not implicitly {@link Game.ZhongJiangInfo.verify|verify} messages.
         * @param message ZhongJiangInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IZhongJiangInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ZhongJiangInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ZhongJiangInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ZhongJiangInfo;

        /**
         * Decodes a ZhongJiangInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ZhongJiangInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ZhongJiangInfo;

        /**
         * Verifies a ZhongJiangInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ChouJiang. */
    interface IChouJiang {

        /** ChouJiang tableCards */
        tableCards?: ((number|Long)[]|null);

        /** ChouJiang doubleCards */
        doubleCards?: ((number|Long)[]|null);

        /** ChouJiang jiangValue */
        jiangValue?: (number|null);

        /** ChouJiang jiangInfo */
        jiangInfo?: (Game.IZhongJiangInfo[]|null);
    }

    /** Represents a ChouJiang. */
    class ChouJiang implements IChouJiang {

        /**
         * Constructs a new ChouJiang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IChouJiang);

        /** ChouJiang tableCards. */
        public tableCards: (number|Long)[];

        /** ChouJiang doubleCards. */
        public doubleCards: (number|Long)[];

        /** ChouJiang jiangValue. */
        public jiangValue: number;

        /** ChouJiang jiangInfo. */
        public jiangInfo: Game.IZhongJiangInfo[];

        /**
         * Creates a new ChouJiang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChouJiang instance
         */
        public static create(properties?: Game.IChouJiang): Game.ChouJiang;

        /**
         * Encodes the specified ChouJiang message. Does not implicitly {@link Game.ChouJiang.verify|verify} messages.
         * @param message ChouJiang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IChouJiang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ChouJiang message, length delimited. Does not implicitly {@link Game.ChouJiang.verify|verify} messages.
         * @param message ChouJiang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IChouJiang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ChouJiang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChouJiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ChouJiang;

        /**
         * Decodes a ChouJiang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChouJiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ChouJiang;

        /**
         * Verifies a ChouJiang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserReconnect. */
    interface IUserReconnect {

        /** UserReconnect roomInfo */
        roomInfo?: (Common.IRoomInfo|null);

        /** UserReconnect players */
        players?: (Common.IPlayerInfo[]|null);

        /** UserReconnect settleItems */
        settleItems?: (Game.ISettleItem[]|null);

        /** UserReconnect customJson */
        customJson?: (string|null);

        /** UserReconnect operation */
        operation?: (Game.IOperation|null);

        /** UserReconnect timePass */
        timePass?: (number|null);
    }

    /** Represents a UserReconnect. */
    class UserReconnect implements IUserReconnect {

        /**
         * Constructs a new UserReconnect.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserReconnect);

        /** UserReconnect roomInfo. */
        public roomInfo?: (Common.IRoomInfo|null);

        /** UserReconnect players. */
        public players: Common.IPlayerInfo[];

        /** UserReconnect settleItems. */
        public settleItems: Game.ISettleItem[];

        /** UserReconnect customJson. */
        public customJson: string;

        /** UserReconnect operation. */
        public operation?: (Game.IOperation|null);

        /** UserReconnect timePass. */
        public timePass: number;

        /**
         * Creates a new UserReconnect instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserReconnect instance
         */
        public static create(properties?: Game.IUserReconnect): Game.UserReconnect;

        /**
         * Encodes the specified UserReconnect message. Does not implicitly {@link Game.UserReconnect.verify|verify} messages.
         * @param message UserReconnect message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserReconnect, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserReconnect message, length delimited. Does not implicitly {@link Game.UserReconnect.verify|verify} messages.
         * @param message UserReconnect message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserReconnect, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserReconnect message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserReconnect;

        /**
         * Decodes a UserReconnect message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserReconnect;

        /**
         * Verifies a UserReconnect message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an UpdatePlayerMoney. */
    interface IUpdatePlayerMoney {

        /** UpdatePlayerMoney moneys */
        moneys?: ((number|Long)[]|null);
    }

    /** Represents an UpdatePlayerMoney. */
    class UpdatePlayerMoney implements IUpdatePlayerMoney {

        /**
         * Constructs a new UpdatePlayerMoney.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUpdatePlayerMoney);

        /** UpdatePlayerMoney moneys. */
        public moneys: (number|Long)[];

        /**
         * Creates a new UpdatePlayerMoney instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UpdatePlayerMoney instance
         */
        public static create(properties?: Game.IUpdatePlayerMoney): Game.UpdatePlayerMoney;

        /**
         * Encodes the specified UpdatePlayerMoney message. Does not implicitly {@link Game.UpdatePlayerMoney.verify|verify} messages.
         * @param message UpdatePlayerMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUpdatePlayerMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UpdatePlayerMoney message, length delimited. Does not implicitly {@link Game.UpdatePlayerMoney.verify|verify} messages.
         * @param message UpdatePlayerMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUpdatePlayerMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an UpdatePlayerMoney message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UpdatePlayerMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UpdatePlayerMoney;

        /**
         * Decodes an UpdatePlayerMoney message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UpdatePlayerMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UpdatePlayerMoney;

        /**
         * Verifies an UpdatePlayerMoney message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an UpdateFanGangPai. */
    interface IUpdateFanGangPai {

        /** UpdateFanGangPai cards */
        cards?: (number[]|null);

        /** UpdateFanGangPai remainCardCount */
        remainCardCount?: (number|null);

        /** UpdateFanGangPai gangCount */
        gangCount?: (number|null);
    }

    /** Represents an UpdateFanGangPai. */
    class UpdateFanGangPai implements IUpdateFanGangPai {

        /**
         * Constructs a new UpdateFanGangPai.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUpdateFanGangPai);

        /** UpdateFanGangPai cards. */
        public cards: number[];

        /** UpdateFanGangPai remainCardCount. */
        public remainCardCount: number;

        /** UpdateFanGangPai gangCount. */
        public gangCount: number;

        /**
         * Creates a new UpdateFanGangPai instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UpdateFanGangPai instance
         */
        public static create(properties?: Game.IUpdateFanGangPai): Game.UpdateFanGangPai;

        /**
         * Encodes the specified UpdateFanGangPai message. Does not implicitly {@link Game.UpdateFanGangPai.verify|verify} messages.
         * @param message UpdateFanGangPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUpdateFanGangPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UpdateFanGangPai message, length delimited. Does not implicitly {@link Game.UpdateFanGangPai.verify|verify} messages.
         * @param message UpdateFanGangPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUpdateFanGangPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an UpdateFanGangPai message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UpdateFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UpdateFanGangPai;

        /**
         * Decodes an UpdateFanGangPai message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UpdateFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UpdateFanGangPai;

        /**
         * Verifies an UpdateFanGangPai message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SelectFanGangPai. */
    interface ISelectFanGangPai {

        /** SelectFanGangPai card */
        card?: (number|null);
    }

    /** Represents a SelectFanGangPai. */
    class SelectFanGangPai implements ISelectFanGangPai {

        /**
         * Constructs a new SelectFanGangPai.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ISelectFanGangPai);

        /** SelectFanGangPai card. */
        public card: number;

        /**
         * Creates a new SelectFanGangPai instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SelectFanGangPai instance
         */
        public static create(properties?: Game.ISelectFanGangPai): Game.SelectFanGangPai;

        /**
         * Encodes the specified SelectFanGangPai message. Does not implicitly {@link Game.SelectFanGangPai.verify|verify} messages.
         * @param message SelectFanGangPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ISelectFanGangPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SelectFanGangPai message, length delimited. Does not implicitly {@link Game.SelectFanGangPai.verify|verify} messages.
         * @param message SelectFanGangPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ISelectFanGangPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SelectFanGangPai message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SelectFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.SelectFanGangPai;

        /**
         * Decodes a SelectFanGangPai message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SelectFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.SelectFanGangPai;

        /**
         * Verifies a SelectFanGangPai message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PaiXingTestRequest. */
    interface IPaiXingTestRequest {

        /** PaiXingTestRequest indexs */
        indexs?: (number[]|null);

        /** PaiXingTestRequest request */
        request?: (number|null);
    }

    /** Represents a PaiXingTestRequest. */
    class PaiXingTestRequest implements IPaiXingTestRequest {

        /**
         * Constructs a new PaiXingTestRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPaiXingTestRequest);

        /** PaiXingTestRequest indexs. */
        public indexs: number[];

        /** PaiXingTestRequest request. */
        public request: number;

        /**
         * Creates a new PaiXingTestRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PaiXingTestRequest instance
         */
        public static create(properties?: Game.IPaiXingTestRequest): Game.PaiXingTestRequest;

        /**
         * Encodes the specified PaiXingTestRequest message. Does not implicitly {@link Game.PaiXingTestRequest.verify|verify} messages.
         * @param message PaiXingTestRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPaiXingTestRequest, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PaiXingTestRequest message, length delimited. Does not implicitly {@link Game.PaiXingTestRequest.verify|verify} messages.
         * @param message PaiXingTestRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPaiXingTestRequest, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PaiXingTestRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PaiXingTestRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PaiXingTestRequest;

        /**
         * Decodes a PaiXingTestRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PaiXingTestRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PaiXingTestRequest;

        /**
         * Verifies a PaiXingTestRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PaiXingInfo. */
    interface IPaiXingInfo {

        /** PaiXingInfo id */
        id?: (number|Long|null);

        /** PaiXingInfo displayName */
        displayName?: (string|null);
    }

    /** Represents a PaiXingInfo. */
    class PaiXingInfo implements IPaiXingInfo {

        /**
         * Constructs a new PaiXingInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPaiXingInfo);

        /** PaiXingInfo id. */
        public id: (number|Long);

        /** PaiXingInfo displayName. */
        public displayName: string;

        /**
         * Creates a new PaiXingInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PaiXingInfo instance
         */
        public static create(properties?: Game.IPaiXingInfo): Game.PaiXingInfo;

        /**
         * Encodes the specified PaiXingInfo message. Does not implicitly {@link Game.PaiXingInfo.verify|verify} messages.
         * @param message PaiXingInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPaiXingInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PaiXingInfo message, length delimited. Does not implicitly {@link Game.PaiXingInfo.verify|verify} messages.
         * @param message PaiXingInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPaiXingInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PaiXingInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PaiXingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PaiXingInfo;

        /**
         * Decodes a PaiXingInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PaiXingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PaiXingInfo;

        /**
         * Verifies a PaiXingInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PaiXingTestResult. */
    interface IPaiXingTestResult {

        /** PaiXingTestResult paiXing */
        paiXing?: (Game.IPaiXingInfo[]|null);

        /** PaiXingTestResult result */
        result?: (number|null);

        /** PaiXingTestResult paiXingIndex */
        paiXingIndex?: (number|null);
    }

    /** Represents a PaiXingTestResult. */
    class PaiXingTestResult implements IPaiXingTestResult {

        /**
         * Constructs a new PaiXingTestResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPaiXingTestResult);

        /** PaiXingTestResult paiXing. */
        public paiXing: Game.IPaiXingInfo[];

        /** PaiXingTestResult result. */
        public result: number;

        /** PaiXingTestResult paiXingIndex. */
        public paiXingIndex: number;

        /**
         * Creates a new PaiXingTestResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PaiXingTestResult instance
         */
        public static create(properties?: Game.IPaiXingTestResult): Game.PaiXingTestResult;

        /**
         * Encodes the specified PaiXingTestResult message. Does not implicitly {@link Game.PaiXingTestResult.verify|verify} messages.
         * @param message PaiXingTestResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPaiXingTestResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PaiXingTestResult message, length delimited. Does not implicitly {@link Game.PaiXingTestResult.verify|verify} messages.
         * @param message PaiXingTestResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPaiXingTestResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PaiXingTestResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PaiXingTestResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PaiXingTestResult;

        /**
         * Decodes a PaiXingTestResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PaiXingTestResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PaiXingTestResult;

        /**
         * Verifies a PaiXingTestResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a LastTimeHuangZhuang. */
    interface ILastTimeHuangZhuang {

        /** LastTimeHuangZhuang isHuang */
        isHuang?: (number|null);

        /** LastTimeHuangZhuang huangNum */
        huangNum?: (number|null);
    }

    /** Represents a LastTimeHuangZhuang. */
    class LastTimeHuangZhuang implements ILastTimeHuangZhuang {

        /**
         * Constructs a new LastTimeHuangZhuang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ILastTimeHuangZhuang);

        /** LastTimeHuangZhuang isHuang. */
        public isHuang: number;

        /** LastTimeHuangZhuang huangNum. */
        public huangNum: number;

        /**
         * Creates a new LastTimeHuangZhuang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns LastTimeHuangZhuang instance
         */
        public static create(properties?: Game.ILastTimeHuangZhuang): Game.LastTimeHuangZhuang;

        /**
         * Encodes the specified LastTimeHuangZhuang message. Does not implicitly {@link Game.LastTimeHuangZhuang.verify|verify} messages.
         * @param message LastTimeHuangZhuang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ILastTimeHuangZhuang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified LastTimeHuangZhuang message, length delimited. Does not implicitly {@link Game.LastTimeHuangZhuang.verify|verify} messages.
         * @param message LastTimeHuangZhuang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ILastTimeHuangZhuang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a LastTimeHuangZhuang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns LastTimeHuangZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.LastTimeHuangZhuang;

        /**
         * Decodes a LastTimeHuangZhuang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns LastTimeHuangZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.LastTimeHuangZhuang;

        /**
         * Verifies a LastTimeHuangZhuang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an UpdateLeftCards. */
    interface IUpdateLeftCards {

        /** UpdateLeftCards leftCards */
        leftCards?: (number|null);
    }

    /** Represents an UpdateLeftCards. */
    class UpdateLeftCards implements IUpdateLeftCards {

        /**
         * Constructs a new UpdateLeftCards.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUpdateLeftCards);

        /** UpdateLeftCards leftCards. */
        public leftCards: number;

        /**
         * Creates a new UpdateLeftCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UpdateLeftCards instance
         */
        public static create(properties?: Game.IUpdateLeftCards): Game.UpdateLeftCards;

        /**
         * Encodes the specified UpdateLeftCards message. Does not implicitly {@link Game.UpdateLeftCards.verify|verify} messages.
         * @param message UpdateLeftCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUpdateLeftCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UpdateLeftCards message, length delimited. Does not implicitly {@link Game.UpdateLeftCards.verify|verify} messages.
         * @param message UpdateLeftCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUpdateLeftCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an UpdateLeftCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UpdateLeftCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UpdateLeftCards;

        /**
         * Decodes an UpdateLeftCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UpdateLeftCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UpdateLeftCards;

        /**
         * Verifies an UpdateLeftCards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FanGangPai. */
    interface IFanGangPai {

        /** FanGangPai cards */
        cards?: (number[]|null);
    }

    /** Represents a FanGangPai. */
    class FanGangPai implements IFanGangPai {

        /**
         * Constructs a new FanGangPai.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IFanGangPai);

        /** FanGangPai cards. */
        public cards: number[];

        /**
         * Creates a new FanGangPai instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FanGangPai instance
         */
        public static create(properties?: Game.IFanGangPai): Game.FanGangPai;

        /**
         * Encodes the specified FanGangPai message. Does not implicitly {@link Game.FanGangPai.verify|verify} messages.
         * @param message FanGangPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IFanGangPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FanGangPai message, length delimited. Does not implicitly {@link Game.FanGangPai.verify|verify} messages.
         * @param message FanGangPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IFanGangPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FanGangPai message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.FanGangPai;

        /**
         * Decodes a FanGangPai message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.FanGangPai;

        /**
         * Verifies a FanGangPai message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a XiaZhuResults. */
    interface IXiaZhuResults {

        /** XiaZhuResults options */
        options?: (number[]|null);
    }

    /** Represents a XiaZhuResults. */
    class XiaZhuResults implements IXiaZhuResults {

        /**
         * Constructs a new XiaZhuResults.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IXiaZhuResults);

        /** XiaZhuResults options. */
        public options: number[];

        /**
         * Creates a new XiaZhuResults instance using the specified properties.
         * @param [properties] Properties to set
         * @returns XiaZhuResults instance
         */
        public static create(properties?: Game.IXiaZhuResults): Game.XiaZhuResults;

        /**
         * Encodes the specified XiaZhuResults message. Does not implicitly {@link Game.XiaZhuResults.verify|verify} messages.
         * @param message XiaZhuResults message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IXiaZhuResults, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified XiaZhuResults message, length delimited. Does not implicitly {@link Game.XiaZhuResults.verify|verify} messages.
         * @param message XiaZhuResults message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IXiaZhuResults, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a XiaZhuResults message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns XiaZhuResults
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.XiaZhuResults;

        /**
         * Decodes a XiaZhuResults message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns XiaZhuResults
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.XiaZhuResults;

        /**
         * Verifies a XiaZhuResults message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ChiSanKouResult. */
    interface IChiSanKouResult {

        /** ChiSanKouResult isChiSanKou */
        isChiSanKou?: (boolean|null);

        /** ChiSanKouResult seat */
        seat?: (number|null);
    }

    /** Represents a ChiSanKouResult. */
    class ChiSanKouResult implements IChiSanKouResult {

        /**
         * Constructs a new ChiSanKouResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IChiSanKouResult);

        /** ChiSanKouResult isChiSanKou. */
        public isChiSanKou: boolean;

        /** ChiSanKouResult seat. */
        public seat: number;

        /**
         * Creates a new ChiSanKouResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChiSanKouResult instance
         */
        public static create(properties?: Game.IChiSanKouResult): Game.ChiSanKouResult;

        /**
         * Encodes the specified ChiSanKouResult message. Does not implicitly {@link Game.ChiSanKouResult.verify|verify} messages.
         * @param message ChiSanKouResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IChiSanKouResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ChiSanKouResult message, length delimited. Does not implicitly {@link Game.ChiSanKouResult.verify|verify} messages.
         * @param message ChiSanKouResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IChiSanKouResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ChiSanKouResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChiSanKouResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ChiSanKouResult;

        /**
         * Decodes a ChiSanKouResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChiSanKouResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ChiSanKouResult;

        /**
         * Verifies a ChiSanKouResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ToWaitGiveup. */
    interface IToWaitGiveup {

        /** ToWaitGiveup seatIdList */
        seatIdList?: (number[]|null);
    }

    /** Represents a ToWaitGiveup. */
    class ToWaitGiveup implements IToWaitGiveup {

        /**
         * Constructs a new ToWaitGiveup.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IToWaitGiveup);

        /** ToWaitGiveup seatIdList. */
        public seatIdList: number[];

        /**
         * Creates a new ToWaitGiveup instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ToWaitGiveup instance
         */
        public static create(properties?: Game.IToWaitGiveup): Game.ToWaitGiveup;

        /**
         * Encodes the specified ToWaitGiveup message. Does not implicitly {@link Game.ToWaitGiveup.verify|verify} messages.
         * @param message ToWaitGiveup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IToWaitGiveup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ToWaitGiveup message, length delimited. Does not implicitly {@link Game.ToWaitGiveup.verify|verify} messages.
         * @param message ToWaitGiveup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IToWaitGiveup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ToWaitGiveup;

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ToWaitGiveup;

        /**
         * Verifies a ToWaitGiveup message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserGiveUpOption. */
    interface IUserGiveUpOption {

        /** UserGiveUpOption seatId */
        seatId?: (number|null);

        /** UserGiveUpOption userId */
        userId?: (number|Long|null);

        /** UserGiveUpOption isGiveUp */
        isGiveUp?: (number|null);
    }

    /** Represents a UserGiveUpOption. */
    class UserGiveUpOption implements IUserGiveUpOption {

        /**
         * Constructs a new UserGiveUpOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserGiveUpOption);

        /** UserGiveUpOption seatId. */
        public seatId: number;

        /** UserGiveUpOption userId. */
        public userId: (number|Long);

        /** UserGiveUpOption isGiveUp. */
        public isGiveUp: number;

        /**
         * Creates a new UserGiveUpOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserGiveUpOption instance
         */
        public static create(properties?: Game.IUserGiveUpOption): Game.UserGiveUpOption;

        /**
         * Encodes the specified UserGiveUpOption message. Does not implicitly {@link Game.UserGiveUpOption.verify|verify} messages.
         * @param message UserGiveUpOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserGiveUpOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserGiveUpOption message, length delimited. Does not implicitly {@link Game.UserGiveUpOption.verify|verify} messages.
         * @param message UserGiveUpOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserGiveUpOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserGiveUpOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserGiveUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserGiveUpOption;

        /**
         * Decodes a UserGiveUpOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserGiveUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserGiveUpOption;

        /**
         * Verifies a UserGiveUpOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a MaiMaResult. */
    interface IMaiMaResult {

        /** MaiMaResult zhuangSeatId */
        zhuangSeatId?: (number|null);

        /** MaiMaResult options */
        options?: (Game.IHorseInfo[]|null);
    }

    /** Represents a MaiMaResult. */
    class MaiMaResult implements IMaiMaResult {

        /**
         * Constructs a new MaiMaResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IMaiMaResult);

        /** MaiMaResult zhuangSeatId. */
        public zhuangSeatId: number;

        /** MaiMaResult options. */
        public options: Game.IHorseInfo[];

        /**
         * Creates a new MaiMaResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MaiMaResult instance
         */
        public static create(properties?: Game.IMaiMaResult): Game.MaiMaResult;

        /**
         * Encodes the specified MaiMaResult message. Does not implicitly {@link Game.MaiMaResult.verify|verify} messages.
         * @param message MaiMaResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IMaiMaResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified MaiMaResult message, length delimited. Does not implicitly {@link Game.MaiMaResult.verify|verify} messages.
         * @param message MaiMaResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IMaiMaResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a MaiMaResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MaiMaResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.MaiMaResult;

        /**
         * Decodes a MaiMaResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MaiMaResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.MaiMaResult;

        /**
         * Verifies a MaiMaResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HorseInfo. */
    interface IHorseInfo {

        /** HorseInfo horseSeatId */
        horseSeatId?: (number|null);

        /** HorseInfo horseCard */
        horseCard?: (number|null);
    }

    /** Represents a HorseInfo. */
    class HorseInfo implements IHorseInfo {

        /**
         * Constructs a new HorseInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IHorseInfo);

        /** HorseInfo horseSeatId. */
        public horseSeatId: number;

        /** HorseInfo horseCard. */
        public horseCard: number;

        /**
         * Creates a new HorseInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HorseInfo instance
         */
        public static create(properties?: Game.IHorseInfo): Game.HorseInfo;

        /**
         * Encodes the specified HorseInfo message. Does not implicitly {@link Game.HorseInfo.verify|verify} messages.
         * @param message HorseInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IHorseInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HorseInfo message, length delimited. Does not implicitly {@link Game.HorseInfo.verify|verify} messages.
         * @param message HorseInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IHorseInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HorseInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HorseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.HorseInfo;

        /**
         * Decodes a HorseInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HorseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.HorseInfo;

        /**
         * Verifies a HorseInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a MaiMaSettle. */
    interface IMaiMaSettle {

        /** MaiMaSettle options */
        options?: (number[]|null);

        /** MaiMaSettle monenys */
        monenys?: (number[]|null);
    }

    /** Represents a MaiMaSettle. */
    class MaiMaSettle implements IMaiMaSettle {

        /**
         * Constructs a new MaiMaSettle.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IMaiMaSettle);

        /** MaiMaSettle options. */
        public options: number[];

        /** MaiMaSettle monenys. */
        public monenys: number[];

        /**
         * Creates a new MaiMaSettle instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MaiMaSettle instance
         */
        public static create(properties?: Game.IMaiMaSettle): Game.MaiMaSettle;

        /**
         * Encodes the specified MaiMaSettle message. Does not implicitly {@link Game.MaiMaSettle.verify|verify} messages.
         * @param message MaiMaSettle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IMaiMaSettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified MaiMaSettle message, length delimited. Does not implicitly {@link Game.MaiMaSettle.verify|verify} messages.
         * @param message MaiMaSettle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IMaiMaSettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a MaiMaSettle message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MaiMaSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.MaiMaSettle;

        /**
         * Decodes a MaiMaSettle message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MaiMaSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.MaiMaSettle;

        /**
         * Verifies a MaiMaSettle message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DiTingStatus. */
    interface IDiTingStatus {

        /** DiTingStatus status */
        status?: (number|null);
    }

    /** Represents a DiTingStatus. */
    class DiTingStatus implements IDiTingStatus {

        /**
         * Constructs a new DiTingStatus.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDiTingStatus);

        /** DiTingStatus status. */
        public status: number;

        /**
         * Creates a new DiTingStatus instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DiTingStatus instance
         */
        public static create(properties?: Game.IDiTingStatus): Game.DiTingStatus;

        /**
         * Encodes the specified DiTingStatus message. Does not implicitly {@link Game.DiTingStatus.verify|verify} messages.
         * @param message DiTingStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDiTingStatus, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DiTingStatus message, length delimited. Does not implicitly {@link Game.DiTingStatus.verify|verify} messages.
         * @param message DiTingStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDiTingStatus, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DiTingStatus message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DiTingStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DiTingStatus;

        /**
         * Decodes a DiTingStatus message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DiTingStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DiTingStatus;

        /**
         * Verifies a DiTingStatus message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an UpdatePaoCard. */
    interface IUpdatePaoCard {

        /** UpdatePaoCard langQiSeatId */
        langQiSeatId?: (number|null);

        /** UpdatePaoCard paoCardTBytes */
        paoCardTBytes?: (number[]|null);

        /** UpdatePaoCard newPaoCardTBytes */
        newPaoCardTBytes?: (number[]|null);
    }

    /** Represents an UpdatePaoCard. */
    class UpdatePaoCard implements IUpdatePaoCard {

        /**
         * Constructs a new UpdatePaoCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUpdatePaoCard);

        /** UpdatePaoCard langQiSeatId. */
        public langQiSeatId: number;

        /** UpdatePaoCard paoCardTBytes. */
        public paoCardTBytes: number[];

        /** UpdatePaoCard newPaoCardTBytes. */
        public newPaoCardTBytes: number[];

        /**
         * Creates a new UpdatePaoCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UpdatePaoCard instance
         */
        public static create(properties?: Game.IUpdatePaoCard): Game.UpdatePaoCard;

        /**
         * Encodes the specified UpdatePaoCard message. Does not implicitly {@link Game.UpdatePaoCard.verify|verify} messages.
         * @param message UpdatePaoCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUpdatePaoCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UpdatePaoCard message, length delimited. Does not implicitly {@link Game.UpdatePaoCard.verify|verify} messages.
         * @param message UpdatePaoCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUpdatePaoCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an UpdatePaoCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UpdatePaoCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UpdatePaoCard;

        /**
         * Decodes an UpdatePaoCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UpdatePaoCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UpdatePaoCard;

        /**
         * Verifies an UpdatePaoCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GuanSi. */
    interface IGuanSi {

        /** GuanSi seatId */
        seatId?: (number|null);
    }

    /** Represents a GuanSi. */
    class GuanSi implements IGuanSi {

        /**
         * Constructs a new GuanSi.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IGuanSi);

        /** GuanSi seatId. */
        public seatId: number;

        /**
         * Creates a new GuanSi instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GuanSi instance
         */
        public static create(properties?: Game.IGuanSi): Game.GuanSi;

        /**
         * Encodes the specified GuanSi message. Does not implicitly {@link Game.GuanSi.verify|verify} messages.
         * @param message GuanSi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IGuanSi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GuanSi message, length delimited. Does not implicitly {@link Game.GuanSi.verify|verify} messages.
         * @param message GuanSi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IGuanSi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GuanSi message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GuanSi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.GuanSi;

        /**
         * Decodes a GuanSi message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GuanSi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.GuanSi;

        /**
         * Verifies a GuanSi message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a JiQiangResult. */
    interface IJiQiangResult {

        /** JiQiangResult cardList */
        cardList?: (number[]|null);
    }

    /** Represents a JiQiangResult. */
    class JiQiangResult implements IJiQiangResult {

        /**
         * Constructs a new JiQiangResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IJiQiangResult);

        /** JiQiangResult cardList. */
        public cardList: number[];

        /**
         * Creates a new JiQiangResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns JiQiangResult instance
         */
        public static create(properties?: Game.IJiQiangResult): Game.JiQiangResult;

        /**
         * Encodes the specified JiQiangResult message. Does not implicitly {@link Game.JiQiangResult.verify|verify} messages.
         * @param message JiQiangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IJiQiangResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified JiQiangResult message, length delimited. Does not implicitly {@link Game.JiQiangResult.verify|verify} messages.
         * @param message JiQiangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IJiQiangResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a JiQiangResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns JiQiangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.JiQiangResult;

        /**
         * Decodes a JiQiangResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns JiQiangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.JiQiangResult;

        /**
         * Verifies a JiQiangResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DouDiZhu. */
    interface IDouDiZhu {

        /** DouDiZhu seatId */
        seatId?: (number|null);
    }

    /** Represents a DouDiZhu. */
    class DouDiZhu implements IDouDiZhu {

        /**
         * Constructs a new DouDiZhu.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDouDiZhu);

        /** DouDiZhu seatId. */
        public seatId: number;

        /**
         * Creates a new DouDiZhu instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DouDiZhu instance
         */
        public static create(properties?: Game.IDouDiZhu): Game.DouDiZhu;

        /**
         * Encodes the specified DouDiZhu message. Does not implicitly {@link Game.DouDiZhu.verify|verify} messages.
         * @param message DouDiZhu message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDouDiZhu, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DouDiZhu message, length delimited. Does not implicitly {@link Game.DouDiZhu.verify|verify} messages.
         * @param message DouDiZhu message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDouDiZhu, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DouDiZhu message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DouDiZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DouDiZhu;

        /**
         * Decodes a DouDiZhu message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DouDiZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DouDiZhu;

        /**
         * Verifies a DouDiZhu message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HuanSanZhang. */
    interface IHuanSanZhang {

        /** HuanSanZhang seatId */
        seatId?: (number|null);

        /** HuanSanZhang cards */
        cards?: (number[]|null);
    }

    /** Represents a HuanSanZhang. */
    class HuanSanZhang implements IHuanSanZhang {

        /**
         * Constructs a new HuanSanZhang.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IHuanSanZhang);

        /** HuanSanZhang seatId. */
        public seatId: number;

        /** HuanSanZhang cards. */
        public cards: number[];

        /**
         * Creates a new HuanSanZhang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuanSanZhang instance
         */
        public static create(properties?: Game.IHuanSanZhang): Game.HuanSanZhang;

        /**
         * Encodes the specified HuanSanZhang message. Does not implicitly {@link Game.HuanSanZhang.verify|verify} messages.
         * @param message HuanSanZhang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IHuanSanZhang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HuanSanZhang message, length delimited. Does not implicitly {@link Game.HuanSanZhang.verify|verify} messages.
         * @param message HuanSanZhang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IHuanSanZhang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HuanSanZhang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuanSanZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.HuanSanZhang;

        /**
         * Decodes a HuanSanZhang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuanSanZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.HuanSanZhang;

        /**
         * Verifies a HuanSanZhang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BaoHuInfo. */
    interface IBaoHuInfo {

        /** BaoHuInfo baoHuInfo */
        baoHuInfo?: (number[]|null);
    }

    /** Represents a BaoHuInfo. */
    class BaoHuInfo implements IBaoHuInfo {

        /**
         * Constructs a new BaoHuInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IBaoHuInfo);

        /** BaoHuInfo baoHuInfo. */
        public baoHuInfo: number[];

        /**
         * Creates a new BaoHuInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BaoHuInfo instance
         */
        public static create(properties?: Game.IBaoHuInfo): Game.BaoHuInfo;

        /**
         * Encodes the specified BaoHuInfo message. Does not implicitly {@link Game.BaoHuInfo.verify|verify} messages.
         * @param message BaoHuInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IBaoHuInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BaoHuInfo message, length delimited. Does not implicitly {@link Game.BaoHuInfo.verify|verify} messages.
         * @param message BaoHuInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IBaoHuInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BaoHuInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BaoHuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.BaoHuInfo;

        /**
         * Decodes a BaoHuInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BaoHuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.BaoHuInfo;

        /**
         * Verifies a BaoHuInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BuHuaZhaPai. */
    interface IBuHuaZhaPai {

        /** BuHuaZhaPai seatId */
        seatId?: (number|null);

        /** BuHuaZhaPai cards */
        cards?: (number[]|null);

        /** BuHuaZhaPai isBanker */
        isBanker?: (boolean|null);

        /** BuHuaZhaPai remainCardNum */
        remainCardNum?: (number|null);
    }

    /** Represents a BuHuaZhaPai. */
    class BuHuaZhaPai implements IBuHuaZhaPai {

        /**
         * Constructs a new BuHuaZhaPai.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IBuHuaZhaPai);

        /** BuHuaZhaPai seatId. */
        public seatId: number;

        /** BuHuaZhaPai cards. */
        public cards: number[];

        /** BuHuaZhaPai isBanker. */
        public isBanker: boolean;

        /** BuHuaZhaPai remainCardNum. */
        public remainCardNum: number;

        /**
         * Creates a new BuHuaZhaPai instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BuHuaZhaPai instance
         */
        public static create(properties?: Game.IBuHuaZhaPai): Game.BuHuaZhaPai;

        /**
         * Encodes the specified BuHuaZhaPai message. Does not implicitly {@link Game.BuHuaZhaPai.verify|verify} messages.
         * @param message BuHuaZhaPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IBuHuaZhaPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BuHuaZhaPai message, length delimited. Does not implicitly {@link Game.BuHuaZhaPai.verify|verify} messages.
         * @param message BuHuaZhaPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IBuHuaZhaPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BuHuaZhaPai message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BuHuaZhaPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.BuHuaZhaPai;

        /**
         * Decodes a BuHuaZhaPai message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BuHuaZhaPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.BuHuaZhaPai;

        /**
         * Verifies a BuHuaZhaPai message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BaoPai. */
    interface IBaoPai {

        /** BaoPai seatId */
        seatId?: (number|null);

        /** BaoPai tingSeatId */
        tingSeatId?: ((number|Long)[]|null);

        /** BaoPai cards */
        cards?: (number[]|null);

        /** BaoPai status */
        status?: (number|null);

        /** BaoPai showType */
        showType?: (number|null);

        /** BaoPai curSeat */
        curSeat?: (number|null);
    }

    /** Represents a BaoPai. */
    class BaoPai implements IBaoPai {

        /**
         * Constructs a new BaoPai.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IBaoPai);

        /** BaoPai seatId. */
        public seatId: number;

        /** BaoPai tingSeatId. */
        public tingSeatId: (number|Long)[];

        /** BaoPai cards. */
        public cards: number[];

        /** BaoPai status. */
        public status: number;

        /** BaoPai showType. */
        public showType: number;

        /** BaoPai curSeat. */
        public curSeat: number;

        /**
         * Creates a new BaoPai instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BaoPai instance
         */
        public static create(properties?: Game.IBaoPai): Game.BaoPai;

        /**
         * Encodes the specified BaoPai message. Does not implicitly {@link Game.BaoPai.verify|verify} messages.
         * @param message BaoPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IBaoPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BaoPai message, length delimited. Does not implicitly {@link Game.BaoPai.verify|verify} messages.
         * @param message BaoPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IBaoPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BaoPai message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BaoPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.BaoPai;

        /**
         * Decodes a BaoPai message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BaoPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.BaoPai;

        /**
         * Verifies a BaoPai message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HuanBao. */
    interface IHuanBao {

        /** HuanBao seatId */
        seatId?: (number|null);

        /** HuanBao curSeat */
        curSeat?: (number|null);

        /** HuanBao new_cards */
        new_cards?: (number|null);

        /** HuanBao old_cards */
        old_cards?: (number[]|null);

        /** HuanBao status */
        status?: (number|null);

        /** HuanBao showType */
        showType?: (number|null);

        /** HuanBao remainCardCount */
        remainCardCount?: (number|null);
    }

    /** Represents a HuanBao. */
    class HuanBao implements IHuanBao {

        /**
         * Constructs a new HuanBao.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IHuanBao);

        /** HuanBao seatId. */
        public seatId: number;

        /** HuanBao curSeat. */
        public curSeat: number;

        /** HuanBao new_cards. */
        public new_cards: number;

        /** HuanBao old_cards. */
        public old_cards: number[];

        /** HuanBao status. */
        public status: number;

        /** HuanBao showType. */
        public showType: number;

        /** HuanBao remainCardCount. */
        public remainCardCount: number;

        /**
         * Creates a new HuanBao instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuanBao instance
         */
        public static create(properties?: Game.IHuanBao): Game.HuanBao;

        /**
         * Encodes the specified HuanBao message. Does not implicitly {@link Game.HuanBao.verify|verify} messages.
         * @param message HuanBao message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IHuanBao, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HuanBao message, length delimited. Does not implicitly {@link Game.HuanBao.verify|verify} messages.
         * @param message HuanBao message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IHuanBao, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HuanBao message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuanBao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.HuanBao;

        /**
         * Decodes a HuanBao message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuanBao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.HuanBao;

        /**
         * Verifies a HuanBao message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a KeGroupInfo. */
    interface IKeGroupInfo {

        /** KeGroupInfo groupList */
        groupList?: (Common.ICards[]|null);
    }

    /** Represents a KeGroupInfo. */
    class KeGroupInfo implements IKeGroupInfo {

        /**
         * Constructs a new KeGroupInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IKeGroupInfo);

        /** KeGroupInfo groupList. */
        public groupList: Common.ICards[];

        /**
         * Creates a new KeGroupInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns KeGroupInfo instance
         */
        public static create(properties?: Game.IKeGroupInfo): Game.KeGroupInfo;

        /**
         * Encodes the specified KeGroupInfo message. Does not implicitly {@link Game.KeGroupInfo.verify|verify} messages.
         * @param message KeGroupInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IKeGroupInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified KeGroupInfo message, length delimited. Does not implicitly {@link Game.KeGroupInfo.verify|verify} messages.
         * @param message KeGroupInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IKeGroupInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a KeGroupInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns KeGroupInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.KeGroupInfo;

        /**
         * Decodes a KeGroupInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns KeGroupInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.KeGroupInfo;

        /**
         * Verifies a KeGroupInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserChoseGroups. */
    interface IUserChoseGroups {

        /** UserChoseGroups chosenGroups */
        chosenGroups?: (Game.IKeGroupInfo|null);

        /** UserChoseGroups seatId */
        seatId?: (number|null);
    }

    /** Represents a UserChoseGroups. */
    class UserChoseGroups implements IUserChoseGroups {

        /**
         * Constructs a new UserChoseGroups.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserChoseGroups);

        /** UserChoseGroups chosenGroups. */
        public chosenGroups?: (Game.IKeGroupInfo|null);

        /** UserChoseGroups seatId. */
        public seatId: number;

        /**
         * Creates a new UserChoseGroups instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserChoseGroups instance
         */
        public static create(properties?: Game.IUserChoseGroups): Game.UserChoseGroups;

        /**
         * Encodes the specified UserChoseGroups message. Does not implicitly {@link Game.UserChoseGroups.verify|verify} messages.
         * @param message UserChoseGroups message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserChoseGroups, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserChoseGroups message, length delimited. Does not implicitly {@link Game.UserChoseGroups.verify|verify} messages.
         * @param message UserChoseGroups message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserChoseGroups, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserChoseGroups message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserChoseGroups
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserChoseGroups;

        /**
         * Decodes a UserChoseGroups message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserChoseGroups
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserChoseGroups;

        /**
         * Verifies a UserChoseGroups message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserDuResult. */
    interface IUserDuResult {

        /** UserDuResult isDu */
        isDu?: (number|null);

        /** UserDuResult seatId */
        seatId?: (number|null);
    }

    /** Represents a UserDuResult. */
    class UserDuResult implements IUserDuResult {

        /**
         * Constructs a new UserDuResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserDuResult);

        /** UserDuResult isDu. */
        public isDu: number;

        /** UserDuResult seatId. */
        public seatId: number;

        /**
         * Creates a new UserDuResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserDuResult instance
         */
        public static create(properties?: Game.IUserDuResult): Game.UserDuResult;

        /**
         * Encodes the specified UserDuResult message. Does not implicitly {@link Game.UserDuResult.verify|verify} messages.
         * @param message UserDuResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserDuResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserDuResult message, length delimited. Does not implicitly {@link Game.UserDuResult.verify|verify} messages.
         * @param message UserDuResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserDuResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserDuResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserDuResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserDuResult;

        /**
         * Decodes a UserDuResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserDuResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserDuResult;

        /**
         * Verifies a UserDuResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a RestoreDiao. */
    interface IRestoreDiao {

        /** RestoreDiao seatId */
        seatId?: (number|null);

        /** RestoreDiao laiZiCard */
        laiZiCard?: (number|null);

        /** RestoreDiao nativeCard */
        nativeCard?: (number|null);

        /** RestoreDiao handCard */
        handCard?: (Game.IHandCard|null);
    }

    /** Represents a RestoreDiao. */
    class RestoreDiao implements IRestoreDiao {

        /**
         * Constructs a new RestoreDiao.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IRestoreDiao);

        /** RestoreDiao seatId. */
        public seatId: number;

        /** RestoreDiao laiZiCard. */
        public laiZiCard: number;

        /** RestoreDiao nativeCard. */
        public nativeCard: number;

        /** RestoreDiao handCard. */
        public handCard?: (Game.IHandCard|null);

        /**
         * Creates a new RestoreDiao instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RestoreDiao instance
         */
        public static create(properties?: Game.IRestoreDiao): Game.RestoreDiao;

        /**
         * Encodes the specified RestoreDiao message. Does not implicitly {@link Game.RestoreDiao.verify|verify} messages.
         * @param message RestoreDiao message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IRestoreDiao, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified RestoreDiao message, length delimited. Does not implicitly {@link Game.RestoreDiao.verify|verify} messages.
         * @param message RestoreDiao message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IRestoreDiao, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a RestoreDiao message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RestoreDiao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.RestoreDiao;

        /**
         * Decodes a RestoreDiao message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RestoreDiao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.RestoreDiao;

        /**
         * Verifies a RestoreDiao message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a NextOperationUser. */
    interface INextOperationUser {

        /** NextOperationUser seatId */
        seatId?: (number|null);

        /** NextOperationUser customStr */
        customStr?: (string|null);
    }

    /** Represents a NextOperationUser. */
    class NextOperationUser implements INextOperationUser {

        /**
         * Constructs a new NextOperationUser.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.INextOperationUser);

        /** NextOperationUser seatId. */
        public seatId: number;

        /** NextOperationUser customStr. */
        public customStr: string;

        /**
         * Creates a new NextOperationUser instance using the specified properties.
         * @param [properties] Properties to set
         * @returns NextOperationUser instance
         */
        public static create(properties?: Game.INextOperationUser): Game.NextOperationUser;

        /**
         * Encodes the specified NextOperationUser message. Does not implicitly {@link Game.NextOperationUser.verify|verify} messages.
         * @param message NextOperationUser message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.INextOperationUser, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified NextOperationUser message, length delimited. Does not implicitly {@link Game.NextOperationUser.verify|verify} messages.
         * @param message NextOperationUser message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.INextOperationUser, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a NextOperationUser message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns NextOperationUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.NextOperationUser;

        /**
         * Decodes a NextOperationUser message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns NextOperationUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.NextOperationUser;

        /**
         * Verifies a NextOperationUser message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a CheckVersionResult. */
    interface ICheckVersionResult {

        /** CheckVersionResult result */
        result?: (string|null);

        /** CheckVersionResult msg */
        msg?: (string|null);

        /** CheckVersionResult customStr */
        customStr?: (string|null);
    }

    /** Represents a CheckVersionResult. */
    class CheckVersionResult implements ICheckVersionResult {

        /**
         * Constructs a new CheckVersionResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ICheckVersionResult);

        /** CheckVersionResult result. */
        public result: string;

        /** CheckVersionResult msg. */
        public msg: string;

        /** CheckVersionResult customStr. */
        public customStr: string;

        /**
         * Creates a new CheckVersionResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CheckVersionResult instance
         */
        public static create(properties?: Game.ICheckVersionResult): Game.CheckVersionResult;

        /**
         * Encodes the specified CheckVersionResult message. Does not implicitly {@link Game.CheckVersionResult.verify|verify} messages.
         * @param message CheckVersionResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ICheckVersionResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified CheckVersionResult message, length delimited. Does not implicitly {@link Game.CheckVersionResult.verify|verify} messages.
         * @param message CheckVersionResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ICheckVersionResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a CheckVersionResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CheckVersionResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.CheckVersionResult;

        /**
         * Decodes a CheckVersionResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns CheckVersionResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.CheckVersionResult;

        /**
         * Verifies a CheckVersionResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a CheckVersion. */
    interface ICheckVersion {

        /** CheckVersion version */
        version?: (string|null);

        /** CheckVersion customStr */
        customStr?: (string|null);
    }

    /** Represents a CheckVersion. */
    class CheckVersion implements ICheckVersion {

        /**
         * Constructs a new CheckVersion.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.ICheckVersion);

        /** CheckVersion version. */
        public version: string;

        /** CheckVersion customStr. */
        public customStr: string;

        /**
         * Creates a new CheckVersion instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CheckVersion instance
         */
        public static create(properties?: Game.ICheckVersion): Game.CheckVersion;

        /**
         * Encodes the specified CheckVersion message. Does not implicitly {@link Game.CheckVersion.verify|verify} messages.
         * @param message CheckVersion message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.ICheckVersion, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified CheckVersion message, length delimited. Does not implicitly {@link Game.CheckVersion.verify|verify} messages.
         * @param message CheckVersion message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.ICheckVersion, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a CheckVersion message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CheckVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.CheckVersion;

        /**
         * Decodes a CheckVersion message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns CheckVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.CheckVersion;

        /**
         * Verifies a CheckVersion message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DingLiPai. */
    interface IDingLiPai {

        /** DingLiPai liPaiCards */
        liPaiCards?: (string|null);
    }

    /** Represents a DingLiPai. */
    class DingLiPai implements IDingLiPai {

        /**
         * Constructs a new DingLiPai.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDingLiPai);

        /** DingLiPai liPaiCards. */
        public liPaiCards: string;

        /**
         * Creates a new DingLiPai instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DingLiPai instance
         */
        public static create(properties?: Game.IDingLiPai): Game.DingLiPai;

        /**
         * Encodes the specified DingLiPai message. Does not implicitly {@link Game.DingLiPai.verify|verify} messages.
         * @param message DingLiPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDingLiPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DingLiPai message, length delimited. Does not implicitly {@link Game.DingLiPai.verify|verify} messages.
         * @param message DingLiPai message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDingLiPai, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DingLiPai message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DingLiPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DingLiPai;

        /**
         * Decodes a DingLiPai message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DingLiPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DingLiPai;

        /**
         * Verifies a DingLiPai message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a YouJinStatus. */
    interface IYouJinStatus {

        /** YouJinStatus seatId */
        seatId?: (number|null);

        /** YouJinStatus youJinStatus */
        youJinStatus?: (number|null);
    }

    /** Represents a YouJinStatus. */
    class YouJinStatus implements IYouJinStatus {

        /**
         * Constructs a new YouJinStatus.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IYouJinStatus);

        /** YouJinStatus seatId. */
        public seatId: number;

        /** YouJinStatus youJinStatus. */
        public youJinStatus: number;

        /**
         * Creates a new YouJinStatus instance using the specified properties.
         * @param [properties] Properties to set
         * @returns YouJinStatus instance
         */
        public static create(properties?: Game.IYouJinStatus): Game.YouJinStatus;

        /**
         * Encodes the specified YouJinStatus message. Does not implicitly {@link Game.YouJinStatus.verify|verify} messages.
         * @param message YouJinStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IYouJinStatus, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified YouJinStatus message, length delimited. Does not implicitly {@link Game.YouJinStatus.verify|verify} messages.
         * @param message YouJinStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IYouJinStatus, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a YouJinStatus message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns YouJinStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.YouJinStatus;

        /**
         * Decodes a YouJinStatus message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns YouJinStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.YouJinStatus;

        /**
         * Verifies a YouJinStatus message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ResRulesConfig. */
    interface IResRulesConfig {

        /** ResRulesConfig result */
        result?: (string|null);

        /** ResRulesConfig rulesConfig */
        rulesConfig?: (string|null);

        /** ResRulesConfig customStr */
        customStr?: (string|null);
    }

    /** Represents a ResRulesConfig. */
    class ResRulesConfig implements IResRulesConfig {

        /**
         * Constructs a new ResRulesConfig.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IResRulesConfig);

        /** ResRulesConfig result. */
        public result: string;

        /** ResRulesConfig rulesConfig. */
        public rulesConfig: string;

        /** ResRulesConfig customStr. */
        public customStr: string;

        /**
         * Creates a new ResRulesConfig instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ResRulesConfig instance
         */
        public static create(properties?: Game.IResRulesConfig): Game.ResRulesConfig;

        /**
         * Encodes the specified ResRulesConfig message. Does not implicitly {@link Game.ResRulesConfig.verify|verify} messages.
         * @param message ResRulesConfig message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IResRulesConfig, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ResRulesConfig message, length delimited. Does not implicitly {@link Game.ResRulesConfig.verify|verify} messages.
         * @param message ResRulesConfig message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IResRulesConfig, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ResRulesConfig message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ResRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ResRulesConfig;

        /**
         * Decodes a ResRulesConfig message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ResRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ResRulesConfig;

        /**
         * Verifies a ResRulesConfig message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ReqRulesConfig. */
    interface IReqRulesConfig {

        /** ReqRulesConfig md5 */
        md5?: (string|null);

        /** ReqRulesConfig customStr */
        customStr?: (string|null);
    }

    /** Represents a ReqRulesConfig. */
    class ReqRulesConfig implements IReqRulesConfig {

        /**
         * Constructs a new ReqRulesConfig.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IReqRulesConfig);

        /** ReqRulesConfig md5. */
        public md5: string;

        /** ReqRulesConfig customStr. */
        public customStr: string;

        /**
         * Creates a new ReqRulesConfig instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ReqRulesConfig instance
         */
        public static create(properties?: Game.IReqRulesConfig): Game.ReqRulesConfig;

        /**
         * Encodes the specified ReqRulesConfig message. Does not implicitly {@link Game.ReqRulesConfig.verify|verify} messages.
         * @param message ReqRulesConfig message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IReqRulesConfig, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ReqRulesConfig message, length delimited. Does not implicitly {@link Game.ReqRulesConfig.verify|verify} messages.
         * @param message ReqRulesConfig message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IReqRulesConfig, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ReqRulesConfig message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ReqRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.ReqRulesConfig;

        /**
         * Decodes a ReqRulesConfig message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ReqRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.ReqRulesConfig;

        /**
         * Verifies a ReqRulesConfig message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DriverClientVars. */
    interface IDriverClientVars {

        /** DriverClientVars vars */
        vars?: (string|null);
    }

    /** Represents a DriverClientVars. */
    class DriverClientVars implements IDriverClientVars {

        /**
         * Constructs a new DriverClientVars.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IDriverClientVars);

        /** DriverClientVars vars. */
        public vars: string;

        /**
         * Creates a new DriverClientVars instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DriverClientVars instance
         */
        public static create(properties?: Game.IDriverClientVars): Game.DriverClientVars;

        /**
         * Encodes the specified DriverClientVars message. Does not implicitly {@link Game.DriverClientVars.verify|verify} messages.
         * @param message DriverClientVars message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IDriverClientVars, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DriverClientVars message, length delimited. Does not implicitly {@link Game.DriverClientVars.verify|verify} messages.
         * @param message DriverClientVars message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IDriverClientVars, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DriverClientVars message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DriverClientVars
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.DriverClientVars;

        /**
         * Decodes a DriverClientVars message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DriverClientVars
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.DriverClientVars;

        /**
         * Verifies a DriverClientVars message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PropInfo. */
    interface IPropInfo {

        /** PropInfo propType */
        propType?: (number|null);

        /** PropInfo propNum */
        propNum?: (number|Long|null);
    }

    /** Represents a PropInfo. */
    class PropInfo implements IPropInfo {

        /**
         * Constructs a new PropInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IPropInfo);

        /** PropInfo propType. */
        public propType: number;

        /** PropInfo propNum. */
        public propNum: (number|Long);

        /**
         * Creates a new PropInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PropInfo instance
         */
        public static create(properties?: Game.IPropInfo): Game.PropInfo;

        /**
         * Encodes the specified PropInfo message. Does not implicitly {@link Game.PropInfo.verify|verify} messages.
         * @param message PropInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IPropInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PropInfo message, length delimited. Does not implicitly {@link Game.PropInfo.verify|verify} messages.
         * @param message PropInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IPropInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PropInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PropInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.PropInfo;

        /**
         * Decodes a PropInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PropInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.PropInfo;

        /**
         * Verifies a PropInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserUpdateProp. */
    interface IUserUpdateProp {

        /** UserUpdateProp propType */
        propType?: (number[]|null);
    }

    /** Represents a UserUpdateProp. */
    class UserUpdateProp implements IUserUpdateProp {

        /**
         * Constructs a new UserUpdateProp.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserUpdateProp);

        /** UserUpdateProp propType. */
        public propType: number[];

        /**
         * Creates a new UserUpdateProp instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserUpdateProp instance
         */
        public static create(properties?: Game.IUserUpdateProp): Game.UserUpdateProp;

        /**
         * Encodes the specified UserUpdateProp message. Does not implicitly {@link Game.UserUpdateProp.verify|verify} messages.
         * @param message UserUpdateProp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserUpdateProp, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserUpdateProp message, length delimited. Does not implicitly {@link Game.UserUpdateProp.verify|verify} messages.
         * @param message UserUpdateProp message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserUpdateProp, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserUpdateProp message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserUpdateProp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserUpdateProp;

        /**
         * Decodes a UserUpdateProp message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserUpdateProp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserUpdateProp;

        /**
         * Verifies a UserUpdateProp message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserUpdatePropResult. */
    interface IUserUpdatePropResult {

        /** UserUpdatePropResult seatId */
        seatId?: (number|null);

        /** UserUpdatePropResult userId */
        userId?: (number|Long|null);

        /** UserUpdatePropResult propInfo */
        propInfo?: (Game.IPropInfo[]|null);
    }

    /** Represents a UserUpdatePropResult. */
    class UserUpdatePropResult implements IUserUpdatePropResult {

        /**
         * Constructs a new UserUpdatePropResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: Game.IUserUpdatePropResult);

        /** UserUpdatePropResult seatId. */
        public seatId: number;

        /** UserUpdatePropResult userId. */
        public userId: (number|Long);

        /** UserUpdatePropResult propInfo. */
        public propInfo: Game.IPropInfo[];

        /**
         * Creates a new UserUpdatePropResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserUpdatePropResult instance
         */
        public static create(properties?: Game.IUserUpdatePropResult): Game.UserUpdatePropResult;

        /**
         * Encodes the specified UserUpdatePropResult message. Does not implicitly {@link Game.UserUpdatePropResult.verify|verify} messages.
         * @param message UserUpdatePropResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: Game.IUserUpdatePropResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserUpdatePropResult message, length delimited. Does not implicitly {@link Game.UserUpdatePropResult.verify|verify} messages.
         * @param message UserUpdatePropResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: Game.IUserUpdatePropResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserUpdatePropResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserUpdatePropResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): Game.UserUpdatePropResult;

        /**
         * Decodes a UserUpdatePropResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserUpdatePropResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): Game.UserUpdatePropResult;

        /**
         * Verifies a UserUpdatePropResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }
}
