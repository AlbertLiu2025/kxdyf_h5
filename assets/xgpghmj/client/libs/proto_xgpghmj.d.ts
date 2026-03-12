type Long = protobuf.Long;
// DO NOT EDIT! This is a generated file. Edit the JSDoc in src/*.js instead and run 'npm run types'.

/** Namespace mahjong. */
declare namespace mahjong {

    /** Properties of a UserLoginRoom. */
    interface IUserLoginRoom {

        /** UserLoginRoom tai */
        tai?: (number|Long|null);

        /** UserLoginRoom di */
        di?: (number|Long|null);

        /** UserLoginRoom mySeatId */
        mySeatId?: (number|null);

        /** UserLoginRoom myMoney */
        myMoney?: (number|Long|null);

        /** UserLoginRoom players */
        players?: (mahjong_common.IPlayerInfo[]|null);

        /** UserLoginRoom room_level */
        room_level?: (number|null);

        /** UserLoginRoom timerInfoList */
        timerInfoList?: (mahjong_common.ITimerInfo[]|null);

        /** UserLoginRoom extendInfo */
        extendInfo?: (string|null);

        /** UserLoginRoom version */
        version?: (string|null);

        /** UserLoginRoom bloodOpen */
        bloodOpen?: (number|null);

        /** UserLoginRoom isZimoMode */
        isZimoMode?: (number|null);

        /** UserLoginRoom isWildCardMode */
        isWildCardMode?: (number|null);

        /** UserLoginRoom isPrivateRoom */
        isPrivateRoom?: (number|null);

        /** UserLoginRoom privateRoomParam */
        privateRoomParam?: (string|null);

        /** UserLoginRoom getOutCountdown */
        getOutCountdown?: (number|null);

        /** UserLoginRoom isBugMode */
        isBugMode?: (number|null);
    }

    /** Represents a UserLoginRoom. */
    class UserLoginRoom implements IUserLoginRoom {

        /**
         * Constructs a new UserLoginRoom.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IUserLoginRoom);

        /** UserLoginRoom tai. */
        public tai: (number|Long);

        /** UserLoginRoom di. */
        public di: (number|Long);

        /** UserLoginRoom mySeatId. */
        public mySeatId: number;

        /** UserLoginRoom myMoney. */
        public myMoney: (number|Long);

        /** UserLoginRoom players. */
        public players: mahjong_common.IPlayerInfo[];

        /** UserLoginRoom room_level. */
        public room_level: number;

        /** UserLoginRoom timerInfoList. */
        public timerInfoList: mahjong_common.ITimerInfo[];

        /** UserLoginRoom extendInfo. */
        public extendInfo: string;

        /** UserLoginRoom version. */
        public version: string;

        /** UserLoginRoom bloodOpen. */
        public bloodOpen: number;

        /** UserLoginRoom isZimoMode. */
        public isZimoMode: number;

        /** UserLoginRoom isWildCardMode. */
        public isWildCardMode: number;

        /** UserLoginRoom isPrivateRoom. */
        public isPrivateRoom: number;

        /** UserLoginRoom privateRoomParam. */
        public privateRoomParam: string;

        /** UserLoginRoom getOutCountdown. */
        public getOutCountdown: number;

        /** UserLoginRoom isBugMode. */
        public isBugMode: number;

        /**
         * Creates a new UserLoginRoom instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserLoginRoom instance
         */
        public static create(properties?: mahjong.IUserLoginRoom): mahjong.UserLoginRoom;

        /**
         * Encodes the specified UserLoginRoom message. Does not implicitly {@link mahjong.UserLoginRoom.verify|verify} messages.
         * @param message UserLoginRoom message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserLoginRoom, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserLoginRoom message, length delimited. Does not implicitly {@link mahjong.UserLoginRoom.verify|verify} messages.
         * @param message UserLoginRoom message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserLoginRoom, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserLoginRoom;

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserLoginRoom;

        /**
         * Verifies a UserLoginRoom message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GameStart. */
    interface IGameStart {

        /** GameStart bankSeatId */
        bankSeatId?: (number|null);

        /** GameStart dice1 */
        dice1?: (number|null);

        /** GameStart dice2 */
        dice2?: (number|null);

        /** GameStart cardCount */
        cardCount?: (number|null);

        /** GameStart dice3 */
        dice3?: (number|null);

        /** GameStart dice4 */
        dice4?: (number|null);

        /** GameStart moneys */
        moneys?: ((number|Long)[]|null);

        /** GameStart dices */
        dices?: (number[]|null);
    }

    /** Represents a GameStart. */
    class GameStart implements IGameStart {

        /**
         * Constructs a new GameStart.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IGameStart);

        /** GameStart bankSeatId. */
        public bankSeatId: number;

        /** GameStart dice1. */
        public dice1: number;

        /** GameStart dice2. */
        public dice2: number;

        /** GameStart cardCount. */
        public cardCount: number;

        /** GameStart dice3. */
        public dice3: number;

        /** GameStart dice4. */
        public dice4: number;

        /** GameStart moneys. */
        public moneys: (number|Long)[];

        /** GameStart dices. */
        public dices: number[];

        /**
         * Creates a new GameStart instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameStart instance
         */
        public static create(properties?: mahjong.IGameStart): mahjong.GameStart;

        /**
         * Encodes the specified GameStart message. Does not implicitly {@link mahjong.GameStart.verify|verify} messages.
         * @param message GameStart message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IGameStart, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GameStart message, length delimited. Does not implicitly {@link mahjong.GameStart.verify|verify} messages.
         * @param message GameStart message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IGameStart, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GameStart message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GameStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.GameStart;

        /**
         * Decodes a GameStart message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GameStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.GameStart;

        /**
         * Verifies a GameStart message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a HandCards. */
    interface IHandCards {

        /** HandCards cards */
        cards?: (number[]|null);
    }

    /** Represents a HandCards. */
    class HandCards implements IHandCards {

        /**
         * Constructs a new HandCards.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IHandCards);

        /** HandCards cards. */
        public cards: number[];

        /**
         * Creates a new HandCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HandCards instance
         */
        public static create(properties?: mahjong.IHandCards): mahjong.HandCards;

        /**
         * Encodes the specified HandCards message. Does not implicitly {@link mahjong.HandCards.verify|verify} messages.
         * @param message HandCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IHandCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HandCards message, length delimited. Does not implicitly {@link mahjong.HandCards.verify|verify} messages.
         * @param message HandCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IHandCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HandCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.HandCards;

        /**
         * Decodes a HandCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.HandCards;

        /**
         * Verifies a HandCards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DealCardAllUsers. */
    interface IDealCardAllUsers {

        /** DealCardAllUsers cardList */
        cardList?: (mahjong.IHandCards[]|null);

        /** DealCardAllUsers cardsCount */
        cardsCount?: (number[]|null);
    }

    /** Represents a DealCardAllUsers. */
    class DealCardAllUsers implements IDealCardAllUsers {

        /**
         * Constructs a new DealCardAllUsers.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IDealCardAllUsers);

        /** DealCardAllUsers cardList. */
        public cardList: mahjong.IHandCards[];

        /** DealCardAllUsers cardsCount. */
        public cardsCount: number[];

        /**
         * Creates a new DealCardAllUsers instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DealCardAllUsers instance
         */
        public static create(properties?: mahjong.IDealCardAllUsers): mahjong.DealCardAllUsers;

        /**
         * Encodes the specified DealCardAllUsers message. Does not implicitly {@link mahjong.DealCardAllUsers.verify|verify} messages.
         * @param message DealCardAllUsers message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IDealCardAllUsers, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DealCardAllUsers message, length delimited. Does not implicitly {@link mahjong.DealCardAllUsers.verify|verify} messages.
         * @param message DealCardAllUsers message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IDealCardAllUsers, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DealCardAllUsers message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DealCardAllUsers
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.DealCardAllUsers;

        /**
         * Decodes a DealCardAllUsers message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DealCardAllUsers
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.DealCardAllUsers;

        /**
         * Verifies a DealCardAllUsers message.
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
    }

    /** Represents a DealCard. */
    class DealCard implements IDealCard {

        /**
         * Constructs a new DealCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IDealCard);

        /** DealCard cards. */
        public cards: number[];

        /** DealCard cardsCount. */
        public cardsCount: number[];

        /**
         * Creates a new DealCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DealCard instance
         */
        public static create(properties?: mahjong.IDealCard): mahjong.DealCard;

        /**
         * Encodes the specified DealCard message. Does not implicitly {@link mahjong.DealCard.verify|verify} messages.
         * @param message DealCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IDealCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DealCard message, length delimited. Does not implicitly {@link mahjong.DealCard.verify|verify} messages.
         * @param message DealCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IDealCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DealCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.DealCard;

        /**
         * Decodes a DealCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.DealCard;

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

        /** GrabCard opGroups */
        opGroups?: (mahjong_common.IOpGroup[]|null);

        /** GrabCard tingInfos */
        tingInfos?: (mahjong_common.ITingInfo[]|null);
    }

    /** Represents a GrabCard. */
    class GrabCard implements IGrabCard {

        /**
         * Constructs a new GrabCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IGrabCard);

        /** GrabCard seatId. */
        public seatId: number;

        /** GrabCard userId. */
        public userId: (number|Long);

        /** GrabCard card. */
        public card: number;

        /** GrabCard opGroups. */
        public opGroups: mahjong_common.IOpGroup[];

        /** GrabCard tingInfos. */
        public tingInfos: mahjong_common.ITingInfo[];

        /**
         * Creates a new GrabCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GrabCard instance
         */
        public static create(properties?: mahjong.IGrabCard): mahjong.GrabCard;

        /**
         * Encodes the specified GrabCard message. Does not implicitly {@link mahjong.GrabCard.verify|verify} messages.
         * @param message GrabCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IGrabCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GrabCard message, length delimited. Does not implicitly {@link mahjong.GrabCard.verify|verify} messages.
         * @param message GrabCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IGrabCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GrabCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.GrabCard;

        /**
         * Decodes a GrabCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.GrabCard;

        /**
         * Verifies a GrabCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of an OutCard. */
    interface IOutCard {

        /** OutCard seatId */
        seatId?: (number|null);

        /** OutCard userId */
        userId?: (number|Long|null);

        /** OutCard card */
        card?: (number|null);

        /** OutCard opGroups */
        opGroups?: (mahjong_common.IOpGroup[]|null);

        /** OutCard opCode */
        opCode?: (number|Long|null);

        /** OutCard opCards */
        opCards?: (number[]|null);

        /** OutCard tingEnable */
        tingEnable?: (number|null);

        /** OutCard outLaizi */
        outLaizi?: (number|null);

        /** OutCard hadLaizi */
        hadLaizi?: (number|null);
    }

    /** Represents an OutCard. */
    class OutCard implements IOutCard {

        /**
         * Constructs a new OutCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IOutCard);

        /** OutCard seatId. */
        public seatId: number;

        /** OutCard userId. */
        public userId: (number|Long);

        /** OutCard card. */
        public card: number;

        /** OutCard opGroups. */
        public opGroups: mahjong_common.IOpGroup[];

        /** OutCard opCode. */
        public opCode: (number|Long);

        /** OutCard opCards. */
        public opCards: number[];

        /** OutCard tingEnable. */
        public tingEnable: number;

        /** OutCard outLaizi. */
        public outLaizi: number;

        /** OutCard hadLaizi. */
        public hadLaizi: number;

        /**
         * Creates a new OutCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OutCard instance
         */
        public static create(properties?: mahjong.IOutCard): mahjong.OutCard;

        /**
         * Encodes the specified OutCard message. Does not implicitly {@link mahjong.OutCard.verify|verify} messages.
         * @param message OutCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IOutCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified OutCard message, length delimited. Does not implicitly {@link mahjong.OutCard.verify|verify} messages.
         * @param message OutCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IOutCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an OutCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OutCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.OutCard;

        /**
         * Decodes an OutCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OutCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.OutCard;

        /**
         * Verifies an OutCard message.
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

        /** Operation opCode */
        opCode?: (number|Long|null);

        /** Operation opCard */
        opCard?: (number|null);

        /** Operation opCards */
        opCards?: (number[]|null);

        /** Operation cardSeatId */
        cardSeatId?: (number|null);

        /** Operation cardUserId */
        cardUserId?: (number|Long|null);

        /** Operation opGroups */
        opGroups?: (mahjong_common.IOpGroup[]|null);

        /** Operation tingInfos */
        tingInfos?: (mahjong_common.ITingInfo[]|null);

        /** Operation seatIdList */
        seatIdList?: (number[]|null);

        /** Operation settleInfo */
        settleInfo?: (mahjong_common.ISettleInfo[]|null);

        /** Operation cardUserOpCode */
        cardUserOpCode?: (number|Long|null);

        /** Operation cardUserOpCards */
        cardUserOpCards?: (number[]|null);
    }

    /** Represents an Operation. */
    class Operation implements IOperation {

        /**
         * Constructs a new Operation.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IOperation);

        /** Operation seatId. */
        public seatId: number;

        /** Operation userId. */
        public userId: (number|Long);

        /** Operation opCode. */
        public opCode: (number|Long);

        /** Operation opCard. */
        public opCard: number;

        /** Operation opCards. */
        public opCards: number[];

        /** Operation cardSeatId. */
        public cardSeatId: number;

        /** Operation cardUserId. */
        public cardUserId: (number|Long);

        /** Operation opGroups. */
        public opGroups: mahjong_common.IOpGroup[];

        /** Operation tingInfos. */
        public tingInfos: mahjong_common.ITingInfo[];

        /** Operation seatIdList. */
        public seatIdList: number[];

        /** Operation settleInfo. */
        public settleInfo: mahjong_common.ISettleInfo[];

        /** Operation cardUserOpCode. */
        public cardUserOpCode: (number|Long);

        /** Operation cardUserOpCards. */
        public cardUserOpCards: number[];

        /**
         * Creates a new Operation instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Operation instance
         */
        public static create(properties?: mahjong.IOperation): mahjong.Operation;

        /**
         * Encodes the specified Operation message. Does not implicitly {@link mahjong.Operation.verify|verify} messages.
         * @param message Operation message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IOperation, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Operation message, length delimited. Does not implicitly {@link mahjong.Operation.verify|verify} messages.
         * @param message Operation message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IOperation, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an Operation message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.Operation;

        /**
         * Decodes an Operation message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.Operation;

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
        constructor(properties?: mahjong.ISettleRecordData);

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
        public static create(properties?: mahjong.ISettleRecordData): mahjong.SettleRecordData;

        /**
         * Encodes the specified SettleRecordData message. Does not implicitly {@link mahjong.SettleRecordData.verify|verify} messages.
         * @param message SettleRecordData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.ISettleRecordData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleRecordData message, length delimited. Does not implicitly {@link mahjong.SettleRecordData.verify|verify} messages.
         * @param message SettleRecordData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.ISettleRecordData, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.SettleRecordData;

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.SettleRecordData;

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
        settleMoney?: (mahjong_common.IOnceSettleMoney[]|null);

        /** Settle opCode */
        opCode?: (number|null);
    }

    /** Represents a Settle. */
    class Settle implements ISettle {

        /**
         * Constructs a new Settle.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.ISettle);

        /** Settle settleMoney. */
        public settleMoney: mahjong_common.IOnceSettleMoney[];

        /** Settle opCode. */
        public opCode: number;

        /**
         * Creates a new Settle instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Settle instance
         */
        public static create(properties?: mahjong.ISettle): mahjong.Settle;

        /**
         * Encodes the specified Settle message. Does not implicitly {@link mahjong.Settle.verify|verify} messages.
         * @param message Settle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.ISettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Settle message, length delimited. Does not implicitly {@link mahjong.Settle.verify|verify} messages.
         * @param message Settle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.ISettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Settle message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.Settle;

        /**
         * Decodes a Settle message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.Settle;

        /**
         * Verifies a Settle message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a GameOver. */
    interface IGameOver {

        /** GameOver players */
        players?: (mahjong_common.IPlayerInfo[]|null);

        /** GameOver endType */
        endType?: (number|null);

        /** GameOver paoSeatId */
        paoSeatId?: (number|null);

        /** GameOver allSettles */
        allSettles?: (mahjong.ISettle[]|null);
    }

    /** Represents a GameOver. */
    class GameOver implements IGameOver {

        /**
         * Constructs a new GameOver.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IGameOver);

        /** GameOver players. */
        public players: mahjong_common.IPlayerInfo[];

        /** GameOver endType. */
        public endType: number;

        /** GameOver paoSeatId. */
        public paoSeatId: number;

        /** GameOver allSettles. */
        public allSettles: mahjong.ISettle[];

        /**
         * Creates a new GameOver instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameOver instance
         */
        public static create(properties?: mahjong.IGameOver): mahjong.GameOver;

        /**
         * Encodes the specified GameOver message. Does not implicitly {@link mahjong.GameOver.verify|verify} messages.
         * @param message GameOver message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IGameOver, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GameOver message, length delimited. Does not implicitly {@link mahjong.GameOver.verify|verify} messages.
         * @param message GameOver message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IGameOver, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GameOver message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GameOver
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.GameOver;

        /**
         * Decodes a GameOver message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GameOver
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.GameOver;

        /**
         * Verifies a GameOver message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserReconnect. */
    interface IUserReconnect {

        /** UserReconnect roomInfo */
        roomInfo?: (mahjong_common.IRoomInfo|null);

        /** UserReconnect players */
        players?: (mahjong_common.IPlayerInfo[]|null);

        /** UserReconnect timePass */
        timePass?: (number|null);

        /** UserReconnect feedBack */
        feedBack?: (number|null);

        /** UserReconnect opGroups */
        opGroups?: (mahjong_common.IOpGroup[]|null);

        /** UserReconnect tingInfos */
        tingInfos?: (mahjong_common.ITingInfo[]|null);

        /** UserReconnect opCard */
        opCard?: (number|null);

        /** UserReconnect mySeatId */
        mySeatId?: (number|null);

        /** UserReconnect seatIdList */
        seatIdList?: (number[]|null);

        /** UserReconnect currStatus */
        currStatus?: (number|null);

        /** UserReconnect extendInfo */
        extendInfo?: (string|null);

        /** UserReconnect settleData */
        settleData?: (mahjong.ISettleRecordData[]|null);

        /** UserReconnect version */
        version?: (string|null);

        /** UserReconnect bloodOpen */
        bloodOpen?: (number|null);

        /** UserReconnect isZimoMode */
        isZimoMode?: (number|null);

        /** UserReconnect tingEnable */
        tingEnable?: (number|null);

        /** UserReconnect isWildCardMode */
        isWildCardMode?: (number|null);

        /** UserReconnect isPrivateRoom */
        isPrivateRoom?: (number|null);

        /** UserReconnect privateRoomParam */
        privateRoomParam?: (string|null);

        /** UserReconnect getOutCountdown */
        getOutCountdown?: (number|null);

        /** UserReconnect isBugMode */
        isBugMode?: (number|null);
    }

    /** Represents a UserReconnect. */
    class UserReconnect implements IUserReconnect {

        /**
         * Constructs a new UserReconnect.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IUserReconnect);

        /** UserReconnect roomInfo. */
        public roomInfo?: (mahjong_common.IRoomInfo|null);

        /** UserReconnect players. */
        public players: mahjong_common.IPlayerInfo[];

        /** UserReconnect timePass. */
        public timePass: number;

        /** UserReconnect feedBack. */
        public feedBack: number;

        /** UserReconnect opGroups. */
        public opGroups: mahjong_common.IOpGroup[];

        /** UserReconnect tingInfos. */
        public tingInfos: mahjong_common.ITingInfo[];

        /** UserReconnect opCard. */
        public opCard: number;

        /** UserReconnect mySeatId. */
        public mySeatId: number;

        /** UserReconnect seatIdList. */
        public seatIdList: number[];

        /** UserReconnect currStatus. */
        public currStatus: number;

        /** UserReconnect extendInfo. */
        public extendInfo: string;

        /** UserReconnect settleData. */
        public settleData: mahjong.ISettleRecordData[];

        /** UserReconnect version. */
        public version: string;

        /** UserReconnect bloodOpen. */
        public bloodOpen: number;

        /** UserReconnect isZimoMode. */
        public isZimoMode: number;

        /** UserReconnect tingEnable. */
        public tingEnable: number;

        /** UserReconnect isWildCardMode. */
        public isWildCardMode: number;

        /** UserReconnect isPrivateRoom. */
        public isPrivateRoom: number;

        /** UserReconnect privateRoomParam. */
        public privateRoomParam: string;

        /** UserReconnect getOutCountdown. */
        public getOutCountdown: number;

        /** UserReconnect isBugMode. */
        public isBugMode: number;

        /**
         * Creates a new UserReconnect instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserReconnect instance
         */
        public static create(properties?: mahjong.IUserReconnect): mahjong.UserReconnect;

        /**
         * Encodes the specified UserReconnect message. Does not implicitly {@link mahjong.UserReconnect.verify|verify} messages.
         * @param message UserReconnect message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserReconnect, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserReconnect message, length delimited. Does not implicitly {@link mahjong.UserReconnect.verify|verify} messages.
         * @param message UserReconnect message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserReconnect, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserReconnect message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserReconnect;

        /**
         * Decodes a UserReconnect message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserReconnect;

        /**
         * Verifies a UserReconnect message.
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
        constructor(properties?: mahjong.IUserCancel);

        /** UserCancel code. */
        public code: (number|Long);

        /**
         * Creates a new UserCancel instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserCancel instance
         */
        public static create(properties?: mahjong.IUserCancel): mahjong.UserCancel;

        /**
         * Encodes the specified UserCancel message. Does not implicitly {@link mahjong.UserCancel.verify|verify} messages.
         * @param message UserCancel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserCancel, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserCancel message, length delimited. Does not implicitly {@link mahjong.UserCancel.verify|verify} messages.
         * @param message UserCancel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserCancel, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserCancel message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserCancel;

        /**
         * Decodes a UserCancel message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserCancel;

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
        constructor(properties?: mahjong.IPackageAck);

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
        public static create(properties?: mahjong.IPackageAck): mahjong.PackageAck;

        /**
         * Encodes the specified PackageAck message. Does not implicitly {@link mahjong.PackageAck.verify|verify} messages.
         * @param message PackageAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IPackageAck, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PackageAck message, length delimited. Does not implicitly {@link mahjong.PackageAck.verify|verify} messages.
         * @param message PackageAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IPackageAck, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PackageAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.PackageAck;

        /**
         * Decodes a PackageAck message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.PackageAck;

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
        constructor(properties?: mahjong.IUserWaitOperate);

        /** UserWaitOperate opCard. */
        public opCard: number;

        /**
         * Creates a new UserWaitOperate instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserWaitOperate instance
         */
        public static create(properties?: mahjong.IUserWaitOperate): mahjong.UserWaitOperate;

        /**
         * Encodes the specified UserWaitOperate message. Does not implicitly {@link mahjong.UserWaitOperate.verify|verify} messages.
         * @param message UserWaitOperate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserWaitOperate, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserWaitOperate message, length delimited. Does not implicitly {@link mahjong.UserWaitOperate.verify|verify} messages.
         * @param message UserWaitOperate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserWaitOperate, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserWaitOperate;

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserWaitOperate;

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
    }

    /** Represents a SelectGangCard. */
    class SelectGangCard implements ISelectGangCard {

        /**
         * Constructs a new SelectGangCard.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.ISelectGangCard);

        /** SelectGangCard seatId. */
        public seatId: number;

        /** SelectGangCard userId. */
        public userId: (number|Long);

        /** SelectGangCard card. */
        public card: number;

        /**
         * Creates a new SelectGangCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SelectGangCard instance
         */
        public static create(properties?: mahjong.ISelectGangCard): mahjong.SelectGangCard;

        /**
         * Encodes the specified SelectGangCard message. Does not implicitly {@link mahjong.SelectGangCard.verify|verify} messages.
         * @param message SelectGangCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.ISelectGangCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SelectGangCard message, length delimited. Does not implicitly {@link mahjong.SelectGangCard.verify|verify} messages.
         * @param message SelectGangCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.ISelectGangCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.SelectGangCard;

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.SelectGangCard;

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
        constructor(properties?: mahjong.IGangCards);

        /** GangCards cards. */
        public cards: number[];

        /**
         * Creates a new GangCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GangCards instance
         */
        public static create(properties?: mahjong.IGangCards): mahjong.GangCards;

        /**
         * Encodes the specified GangCards message. Does not implicitly {@link mahjong.GangCards.verify|verify} messages.
         * @param message GangCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IGangCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified GangCards message, length delimited. Does not implicitly {@link mahjong.GangCards.verify|verify} messages.
         * @param message GangCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IGangCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a GangCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.GangCards;

        /**
         * Decodes a GangCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.GangCards;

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
        constructor(properties?: mahjong.IGang);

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
        public static create(properties?: mahjong.IGang): mahjong.Gang;

        /**
         * Encodes the specified Gang message. Does not implicitly {@link mahjong.Gang.verify|verify} messages.
         * @param message Gang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IGang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Gang message, length delimited. Does not implicitly {@link mahjong.Gang.verify|verify} messages.
         * @param message Gang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IGang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Gang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.Gang;

        /**
         * Decodes a Gang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.Gang;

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
        opGroups?: (mahjong_common.IOpGroup[]|null);
    }

    /** Represents a FenZhang. */
    class FenZhang implements IFenZhang {

        /**
         * Constructs a new FenZhang.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IFenZhang);

        /** FenZhang seatId. */
        public seatId: number;

        /** FenZhang userId. */
        public userId: (number|Long);

        /** FenZhang cards. */
        public cards: number[];

        /** FenZhang opGroups. */
        public opGroups: mahjong_common.IOpGroup[];

        /**
         * Creates a new FenZhang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FenZhang instance
         */
        public static create(properties?: mahjong.IFenZhang): mahjong.FenZhang;

        /**
         * Encodes the specified FenZhang message. Does not implicitly {@link mahjong.FenZhang.verify|verify} messages.
         * @param message FenZhang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IFenZhang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FenZhang message, length delimited. Does not implicitly {@link mahjong.FenZhang.verify|verify} messages.
         * @param message FenZhang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IFenZhang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FenZhang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.FenZhang;

        /**
         * Decodes a FenZhang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.FenZhang;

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
        constructor(properties?: mahjong.IUserPaoQian);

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
        public static create(properties?: mahjong.IUserPaoQian): mahjong.UserPaoQian;

        /**
         * Encodes the specified UserPaoQian message. Does not implicitly {@link mahjong.UserPaoQian.verify|verify} messages.
         * @param message UserPaoQian message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserPaoQian, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserPaoQian message, length delimited. Does not implicitly {@link mahjong.UserPaoQian.verify|verify} messages.
         * @param message UserPaoQian message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserPaoQian, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserPaoQian;

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserPaoQian;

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
        constructor(properties?: mahjong.IPaoQianOption);

        /** PaoQianOption options. */
        public options: number[];

        /** PaoQianOption limit. */
        public limit: number[];

        /**
         * Creates a new PaoQianOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PaoQianOption instance
         */
        public static create(properties?: mahjong.IPaoQianOption): mahjong.PaoQianOption;

        /**
         * Encodes the specified PaoQianOption message. Does not implicitly {@link mahjong.PaoQianOption.verify|verify} messages.
         * @param message PaoQianOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IPaoQianOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PaoQianOption message, length delimited. Does not implicitly {@link mahjong.PaoQianOption.verify|verify} messages.
         * @param message PaoQianOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IPaoQianOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.PaoQianOption;

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.PaoQianOption;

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
    }

    /** Represents a UserDingQue. */
    class UserDingQue implements IUserDingQue {

        /**
         * Constructs a new UserDingQue.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IUserDingQue);

        /** UserDingQue seatId. */
        public seatId: number;

        /** UserDingQue userId. */
        public userId: (number|Long);

        /** UserDingQue option. */
        public option: number;

        /**
         * Creates a new UserDingQue instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserDingQue instance
         */
        public static create(properties?: mahjong.IUserDingQue): mahjong.UserDingQue;

        /**
         * Encodes the specified UserDingQue message. Does not implicitly {@link mahjong.UserDingQue.verify|verify} messages.
         * @param message UserDingQue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserDingQue, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserDingQue message, length delimited. Does not implicitly {@link mahjong.UserDingQue.verify|verify} messages.
         * @param message UserDingQue message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserDingQue, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserDingQue message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserDingQue;

        /**
         * Decodes a UserDingQue message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserDingQue;

        /**
         * Verifies a UserDingQue message.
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
        constructor(properties?: mahjong.IDingQueOption);

        /** DingQueOption options. */
        public options: number[];

        /** DingQueOption suggestion. */
        public suggestion: number[];

        /**
         * Creates a new DingQueOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DingQueOption instance
         */
        public static create(properties?: mahjong.IDingQueOption): mahjong.DingQueOption;

        /**
         * Encodes the specified DingQueOption message. Does not implicitly {@link mahjong.DingQueOption.verify|verify} messages.
         * @param message DingQueOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IDingQueOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DingQueOption message, length delimited. Does not implicitly {@link mahjong.DingQueOption.verify|verify} messages.
         * @param message DingQueOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IDingQueOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DingQueOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.DingQueOption;

        /**
         * Decodes a DingQueOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.DingQueOption;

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
        constructor(properties?: mahjong.IFanPiGuOption);

        /** FanPiGuOption cards. */
        public cards: number[];

        /**
         * Creates a new FanPiGuOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FanPiGuOption instance
         */
        public static create(properties?: mahjong.IFanPiGuOption): mahjong.FanPiGuOption;

        /**
         * Encodes the specified FanPiGuOption message. Does not implicitly {@link mahjong.FanPiGuOption.verify|verify} messages.
         * @param message FanPiGuOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IFanPiGuOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FanPiGuOption message, length delimited. Does not implicitly {@link mahjong.FanPiGuOption.verify|verify} messages.
         * @param message FanPiGuOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IFanPiGuOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.FanPiGuOption;

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.FanPiGuOption;

        /**
         * Verifies a FanPiGuOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a UserBreakUpOption. */
    interface IUserBreakUpOption {

        /** UserBreakUpOption seatId */
        seatId?: (number|null);

        /** UserBreakUpOption userId */
        userId?: (number|Long|null);

        /** UserBreakUpOption isGiveUp */
        isGiveUp?: (number|null);
    }

    /** Represents a UserBreakUpOption. */
    class UserBreakUpOption implements IUserBreakUpOption {

        /**
         * Constructs a new UserBreakUpOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IUserBreakUpOption);

        /** UserBreakUpOption seatId. */
        public seatId: number;

        /** UserBreakUpOption userId. */
        public userId: (number|Long);

        /** UserBreakUpOption isGiveUp. */
        public isGiveUp: number;

        /**
         * Creates a new UserBreakUpOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserBreakUpOption instance
         */
        public static create(properties?: mahjong.IUserBreakUpOption): mahjong.UserBreakUpOption;

        /**
         * Encodes the specified UserBreakUpOption message. Does not implicitly {@link mahjong.UserBreakUpOption.verify|verify} messages.
         * @param message UserBreakUpOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserBreakUpOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserBreakUpOption message, length delimited. Does not implicitly {@link mahjong.UserBreakUpOption.verify|verify} messages.
         * @param message UserBreakUpOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserBreakUpOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserBreakUpOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserBreakUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserBreakUpOption;

        /**
         * Decodes a UserBreakUpOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserBreakUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserBreakUpOption;

        /**
         * Verifies a UserBreakUpOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a FixLaizi. */
    interface IFixLaizi {

        /** FixLaizi bankSeatId */
        bankSeatId?: (number|null);

        /** FixLaizi dice1 */
        dice1?: (number|null);

        /** FixLaizi dice2 */
        dice2?: (number|null);

        /** FixLaizi fanCard */
        fanCard?: (number[]|null);

        /** FixLaizi laizi */
        laizi?: (number[]|null);
    }

    /** Represents a FixLaizi. */
    class FixLaizi implements IFixLaizi {

        /**
         * Constructs a new FixLaizi.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IFixLaizi);

        /** FixLaizi bankSeatId. */
        public bankSeatId: number;

        /** FixLaizi dice1. */
        public dice1: number;

        /** FixLaizi dice2. */
        public dice2: number;

        /** FixLaizi fanCard. */
        public fanCard: number[];

        /** FixLaizi laizi. */
        public laizi: number[];

        /**
         * Creates a new FixLaizi instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FixLaizi instance
         */
        public static create(properties?: mahjong.IFixLaizi): mahjong.FixLaizi;

        /**
         * Encodes the specified FixLaizi message. Does not implicitly {@link mahjong.FixLaizi.verify|verify} messages.
         * @param message FixLaizi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IFixLaizi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FixLaizi message, length delimited. Does not implicitly {@link mahjong.FixLaizi.verify|verify} messages.
         * @param message FixLaizi message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IFixLaizi, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FixLaizi message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.FixLaizi;

        /**
         * Decodes a FixLaizi message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.FixLaizi;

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
        constructor(properties?: mahjong.ICouZhuang);

        /** CouZhuang card. */
        public card: number;

        /**
         * Creates a new CouZhuang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CouZhuang instance
         */
        public static create(properties?: mahjong.ICouZhuang): mahjong.CouZhuang;

        /**
         * Encodes the specified CouZhuang message. Does not implicitly {@link mahjong.CouZhuang.verify|verify} messages.
         * @param message CouZhuang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.ICouZhuang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified CouZhuang message, length delimited. Does not implicitly {@link mahjong.CouZhuang.verify|verify} messages.
         * @param message CouZhuang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.ICouZhuang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a CouZhuang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.CouZhuang;

        /**
         * Decodes a CouZhuang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.CouZhuang;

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
        constructor(properties?: mahjong.IFoldCard);

        /** FoldCard cards. */
        public cards: number[];

        /** FoldCard seatId. */
        public seatId: number;

        /**
         * Creates a new FoldCard instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FoldCard instance
         */
        public static create(properties?: mahjong.IFoldCard): mahjong.FoldCard;

        /**
         * Encodes the specified FoldCard message. Does not implicitly {@link mahjong.FoldCard.verify|verify} messages.
         * @param message FoldCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IFoldCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FoldCard message, length delimited. Does not implicitly {@link mahjong.FoldCard.verify|verify} messages.
         * @param message FoldCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IFoldCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FoldCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.FoldCard;

        /**
         * Decodes a FoldCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.FoldCard;

        /**
         * Verifies a FoldCard message.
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
        constructor(properties?: mahjong.IToWaitGiveup);

        /** ToWaitGiveup seatIdList. */
        public seatIdList: number[];

        /**
         * Creates a new ToWaitGiveup instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ToWaitGiveup instance
         */
        public static create(properties?: mahjong.IToWaitGiveup): mahjong.ToWaitGiveup;

        /**
         * Encodes the specified ToWaitGiveup message. Does not implicitly {@link mahjong.ToWaitGiveup.verify|verify} messages.
         * @param message ToWaitGiveup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IToWaitGiveup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ToWaitGiveup message, length delimited. Does not implicitly {@link mahjong.ToWaitGiveup.verify|verify} messages.
         * @param message ToWaitGiveup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IToWaitGiveup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.ToWaitGiveup;

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.ToWaitGiveup;

        /**
         * Verifies a ToWaitGiveup message.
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
    }

    /** Represents a BuHua. */
    class BuHua implements IBuHua {

        /**
         * Constructs a new BuHua.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IBuHua);

        /** BuHua seatId. */
        public seatId: number;

        /** BuHua huaCards. */
        public huaCards: number[];

        /** BuHua newCards. */
        public newCards: number[];

        /** BuHua newHuaCards. */
        public newHuaCards: number[];

        /**
         * Creates a new BuHua instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BuHua instance
         */
        public static create(properties?: mahjong.IBuHua): mahjong.BuHua;

        /**
         * Encodes the specified BuHua message. Does not implicitly {@link mahjong.BuHua.verify|verify} messages.
         * @param message BuHua message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IBuHua, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BuHua message, length delimited. Does not implicitly {@link mahjong.BuHua.verify|verify} messages.
         * @param message BuHua message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IBuHua, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BuHua message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.BuHua;

        /**
         * Decodes a BuHua message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.BuHua;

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
        constructor(properties?: mahjong.IExChangeCardOption);

        /** ExChangeCardOption cardList. */
        public cardList: number[];

        /**
         * Creates a new ExChangeCardOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ExChangeCardOption instance
         */
        public static create(properties?: mahjong.IExChangeCardOption): mahjong.ExChangeCardOption;

        /**
         * Encodes the specified ExChangeCardOption message. Does not implicitly {@link mahjong.ExChangeCardOption.verify|verify} messages.
         * @param message ExChangeCardOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IExChangeCardOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ExChangeCardOption message, length delimited. Does not implicitly {@link mahjong.ExChangeCardOption.verify|verify} messages.
         * @param message ExChangeCardOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IExChangeCardOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.ExChangeCardOption;

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.ExChangeCardOption;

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
        constructor(properties?: mahjong.IUserExChangeCard);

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
        public static create(properties?: mahjong.IUserExChangeCard): mahjong.UserExChangeCard;

        /**
         * Encodes the specified UserExChangeCard message. Does not implicitly {@link mahjong.UserExChangeCard.verify|verify} messages.
         * @param message UserExChangeCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IUserExChangeCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserExChangeCard message, length delimited. Does not implicitly {@link mahjong.UserExChangeCard.verify|verify} messages.
         * @param message UserExChangeCard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IUserExChangeCard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.UserExChangeCard;

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.UserExChangeCard;

        /**
         * Verifies a UserExChangeCard message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a MaiDuanMenUser. */
    interface IMaiDuanMenUser {

        /** MaiDuanMenUser seatId */
        seatId?: (number|null);

        /** MaiDuanMenUser dice1 */
        dice1?: (number|null);

        /** MaiDuanMenUser dice2 */
        dice2?: (number|null);
    }

    /** Represents a MaiDuanMenUser. */
    class MaiDuanMenUser implements IMaiDuanMenUser {

        /**
         * Constructs a new MaiDuanMenUser.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IMaiDuanMenUser);

        /** MaiDuanMenUser seatId. */
        public seatId: number;

        /** MaiDuanMenUser dice1. */
        public dice1: number;

        /** MaiDuanMenUser dice2. */
        public dice2: number;

        /**
         * Creates a new MaiDuanMenUser instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MaiDuanMenUser instance
         */
        public static create(properties?: mahjong.IMaiDuanMenUser): mahjong.MaiDuanMenUser;

        /**
         * Encodes the specified MaiDuanMenUser message. Does not implicitly {@link mahjong.MaiDuanMenUser.verify|verify} messages.
         * @param message MaiDuanMenUser message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IMaiDuanMenUser, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified MaiDuanMenUser message, length delimited. Does not implicitly {@link mahjong.MaiDuanMenUser.verify|verify} messages.
         * @param message MaiDuanMenUser message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IMaiDuanMenUser, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.MaiDuanMenUser;

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.MaiDuanMenUser;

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
        constructor(properties?: mahjong.IMaiDuanMenResult);

        /** MaiDuanMenResult seatId. */
        public seatId: number;

        /** MaiDuanMenResult option. */
        public option: number;

        /**
         * Creates a new MaiDuanMenResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MaiDuanMenResult instance
         */
        public static create(properties?: mahjong.IMaiDuanMenResult): mahjong.MaiDuanMenResult;

        /**
         * Encodes the specified MaiDuanMenResult message. Does not implicitly {@link mahjong.MaiDuanMenResult.verify|verify} messages.
         * @param message MaiDuanMenResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IMaiDuanMenResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified MaiDuanMenResult message, length delimited. Does not implicitly {@link mahjong.MaiDuanMenResult.verify|verify} messages.
         * @param message MaiDuanMenResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IMaiDuanMenResult, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.MaiDuanMenResult;

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.MaiDuanMenResult;

        /**
         * Verifies a MaiDuanMenResult message.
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

        /** ShuaiQiang card1 */
        card1?: (number|null);

        /** ShuaiQiang card2 */
        card2?: (number|null);
    }

    /** Represents a ShuaiQiang. */
    class ShuaiQiang implements IShuaiQiang {

        /**
         * Constructs a new ShuaiQiang.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IShuaiQiang);

        /** ShuaiQiang seatId. */
        public seatId: number;

        /** ShuaiQiang userId. */
        public userId: (number|Long);

        /** ShuaiQiang card1. */
        public card1: number;

        /** ShuaiQiang card2. */
        public card2: number;

        /**
         * Creates a new ShuaiQiang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ShuaiQiang instance
         */
        public static create(properties?: mahjong.IShuaiQiang): mahjong.ShuaiQiang;

        /**
         * Encodes the specified ShuaiQiang message. Does not implicitly {@link mahjong.ShuaiQiang.verify|verify} messages.
         * @param message ShuaiQiang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IShuaiQiang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ShuaiQiang message, length delimited. Does not implicitly {@link mahjong.ShuaiQiang.verify|verify} messages.
         * @param message ShuaiQiang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IShuaiQiang, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.ShuaiQiang;

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.ShuaiQiang;

        /**
         * Verifies a ShuaiQiang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BloodWarSettle. */
    interface IBloodWarSettle {

        /** BloodWarSettle status */
        status?: (mahjong_common.IPlayerStatus[]|null);

        /** BloodWarSettle details */
        details?: (mahjong_common.ISettleDetails[]|null);

        /** BloodWarSettle settleInfo */
        settleInfo?: (mahjong_common.IBloodSettleInfo[]|null);

        /** BloodWarSettle isReconnect */
        isReconnect?: (number|null);
    }

    /** Represents a BloodWarSettle. */
    class BloodWarSettle implements IBloodWarSettle {

        /**
         * Constructs a new BloodWarSettle.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IBloodWarSettle);

        /** BloodWarSettle status. */
        public status: mahjong_common.IPlayerStatus[];

        /** BloodWarSettle details. */
        public details: mahjong_common.ISettleDetails[];

        /** BloodWarSettle settleInfo. */
        public settleInfo: mahjong_common.IBloodSettleInfo[];

        /** BloodWarSettle isReconnect. */
        public isReconnect: number;

        /**
         * Creates a new BloodWarSettle instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BloodWarSettle instance
         */
        public static create(properties?: mahjong.IBloodWarSettle): mahjong.BloodWarSettle;

        /**
         * Encodes the specified BloodWarSettle message. Does not implicitly {@link mahjong.BloodWarSettle.verify|verify} messages.
         * @param message BloodWarSettle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IBloodWarSettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BloodWarSettle message, length delimited. Does not implicitly {@link mahjong.BloodWarSettle.verify|verify} messages.
         * @param message BloodWarSettle message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IBloodWarSettle, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BloodWarSettle message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BloodWarSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.BloodWarSettle;

        /**
         * Decodes a BloodWarSettle message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BloodWarSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.BloodWarSettle;

        /**
         * Verifies a BloodWarSettle message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BloodWarLeave. */
    interface IBloodWarLeave {

        /** BloodWarLeave userId */
        userId?: (number|Long|null);
    }

    /** Represents a BloodWarLeave. */
    class BloodWarLeave implements IBloodWarLeave {

        /**
         * Constructs a new BloodWarLeave.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.IBloodWarLeave);

        /** BloodWarLeave userId. */
        public userId: (number|Long);

        /**
         * Creates a new BloodWarLeave instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BloodWarLeave instance
         */
        public static create(properties?: mahjong.IBloodWarLeave): mahjong.BloodWarLeave;

        /**
         * Encodes the specified BloodWarLeave message. Does not implicitly {@link mahjong.BloodWarLeave.verify|verify} messages.
         * @param message BloodWarLeave message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.IBloodWarLeave, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BloodWarLeave message, length delimited. Does not implicitly {@link mahjong.BloodWarLeave.verify|verify} messages.
         * @param message BloodWarLeave message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.IBloodWarLeave, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BloodWarLeave message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BloodWarLeave
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.BloodWarLeave;

        /**
         * Decodes a BloodWarLeave message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BloodWarLeave
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.BloodWarLeave;

        /**
         * Verifies a BloodWarLeave message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a TingAndAutoZimo. */
    interface ITingAndAutoZimo {

        /** TingAndAutoZimo switch */
        "switch"?: (number|null);

        /** TingAndAutoZimo ret */
        ret?: (number|null);
    }

    /** Represents a TingAndAutoZimo. */
    class TingAndAutoZimo implements ITingAndAutoZimo {

        /**
         * Constructs a new TingAndAutoZimo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong.ITingAndAutoZimo);

        /** TingAndAutoZimo switch. */
        public switch: number;

        /** TingAndAutoZimo ret. */
        public ret: number;

        /**
         * Creates a new TingAndAutoZimo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TingAndAutoZimo instance
         */
        public static create(properties?: mahjong.ITingAndAutoZimo): mahjong.TingAndAutoZimo;

        /**
         * Encodes the specified TingAndAutoZimo message. Does not implicitly {@link mahjong.TingAndAutoZimo.verify|verify} messages.
         * @param message TingAndAutoZimo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong.ITingAndAutoZimo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified TingAndAutoZimo message, length delimited. Does not implicitly {@link mahjong.TingAndAutoZimo.verify|verify} messages.
         * @param message TingAndAutoZimo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong.ITingAndAutoZimo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a TingAndAutoZimo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TingAndAutoZimo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong.TingAndAutoZimo;

        /**
         * Decodes a TingAndAutoZimo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TingAndAutoZimo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong.TingAndAutoZimo;

        /**
         * Verifies a TingAndAutoZimo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }
}

/** Namespace mahjong_common. */
declare namespace mahjong_common {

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
        constructor(properties?: mahjong_common.ICard);

        /** Card card. */
        public card: number;

        /** Card status. */
        public status: number;

        /**
         * Creates a new Card instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Card instance
         */
        public static create(properties?: mahjong_common.ICard): mahjong_common.Card;

        /**
         * Encodes the specified Card message. Does not implicitly {@link mahjong_common.Card.verify|verify} messages.
         * @param message Card message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ICard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Card message, length delimited. Does not implicitly {@link mahjong_common.Card.verify|verify} messages.
         * @param message Card message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ICard, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Card message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.Card;

        /**
         * Decodes a Card message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.Card;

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
        constructor(properties?: mahjong_common.ICards);

        /** Cards cards. */
        public cards: number[];

        /**
         * Creates a new Cards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Cards instance
         */
        public static create(properties?: mahjong_common.ICards): mahjong_common.Cards;

        /**
         * Encodes the specified Cards message. Does not implicitly {@link mahjong_common.Cards.verify|verify} messages.
         * @param message Cards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ICards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified Cards message, length delimited. Does not implicitly {@link mahjong_common.Cards.verify|verify} messages.
         * @param message Cards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ICards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a Cards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.Cards;

        /**
         * Decodes a Cards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.Cards;

        /**
         * Verifies a Cards message.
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
        cardsList?: (mahjong_common.ICards[]|null);
    }

    /** Represents an OpGroup. */
    class OpGroup implements IOpGroup {

        /**
         * Constructs a new OpGroup.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IOpGroup);

        /** OpGroup opCode. */
        public opCode: (number|Long);

        /** OpGroup cardsList. */
        public cardsList: mahjong_common.ICards[];

        /**
         * Creates a new OpGroup instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OpGroup instance
         */
        public static create(properties?: mahjong_common.IOpGroup): mahjong_common.OpGroup;

        /**
         * Encodes the specified OpGroup message. Does not implicitly {@link mahjong_common.OpGroup.verify|verify} messages.
         * @param message OpGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IOpGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified OpGroup message, length delimited. Does not implicitly {@link mahjong_common.OpGroup.verify|verify} messages.
         * @param message OpGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IOpGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an OpGroup message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.OpGroup;

        /**
         * Decodes an OpGroup message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.OpGroup;

        /**
         * Verifies an OpGroup message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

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
        fanInfo?: (mahjong_common.IFanInfo[]|null);
    }

    /** Represents a HuInfo. */
    class HuInfo implements IHuInfo {

        /**
         * Constructs a new HuInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IHuInfo);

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
        public fanInfo: mahjong_common.IFanInfo[];

        /**
         * Creates a new HuInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuInfo instance
         */
        public static create(properties?: mahjong_common.IHuInfo): mahjong_common.HuInfo;

        /**
         * Encodes the specified HuInfo message. Does not implicitly {@link mahjong_common.HuInfo.verify|verify} messages.
         * @param message HuInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IHuInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified HuInfo message, length delimited. Does not implicitly {@link mahjong_common.HuInfo.verify|verify} messages.
         * @param message HuInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IHuInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a HuInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.HuInfo;

        /**
         * Decodes a HuInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.HuInfo;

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
        info?: (mahjong_common.IHuInfo[]|null);
    }

    /** Represents a TingInfo. */
    class TingInfo implements ITingInfo {

        /**
         * Constructs a new TingInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.ITingInfo);

        /** TingInfo card. */
        public card: number;

        /** TingInfo info. */
        public info: mahjong_common.IHuInfo[];

        /**
         * Creates a new TingInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TingInfo instance
         */
        public static create(properties?: mahjong_common.ITingInfo): mahjong_common.TingInfo;

        /**
         * Encodes the specified TingInfo message. Does not implicitly {@link mahjong_common.TingInfo.verify|verify} messages.
         * @param message TingInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ITingInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified TingInfo message, length delimited. Does not implicitly {@link mahjong_common.TingInfo.verify|verify} messages.
         * @param message TingInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ITingInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a TingInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.TingInfo;

        /**
         * Decodes a TingInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.TingInfo;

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
        type?: (number|null);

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
        constructor(properties?: mahjong_common.IFanInfo);

        /** FanInfo type. */
        public type: number;

        /** FanInfo fan. */
        public fan: number;

        /** FanInfo bei. */
        public bei: number;

        /**
         * Creates a new FanInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FanInfo instance
         */
        public static create(properties?: mahjong_common.IFanInfo): mahjong_common.FanInfo;

        /**
         * Encodes the specified FanInfo message. Does not implicitly {@link mahjong_common.FanInfo.verify|verify} messages.
         * @param message FanInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IFanInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified FanInfo message, length delimited. Does not implicitly {@link mahjong_common.FanInfo.verify|verify} messages.
         * @param message FanInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IFanInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a FanInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.FanInfo;

        /**
         * Decodes a FanInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.FanInfo;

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
        fanInfo?: (mahjong_common.IFanInfo[]|null);

        /** SettleInfo turnExp */
        turnExp?: (number|Long|null);

        /** SettleInfo winMoney */
        winMoney?: (number|Long|null);

        /** SettleInfo turnMoney */
        turnMoney?: (number|Long|null);

        /** SettleInfo moneyItemList */
        moneyItemList?: (mahjong_common.ISettleMoney[]|null);

        /** SettleInfo isBroked */
        isBroked?: (number|null);

        /** SettleInfo isLessWin */
        isLessWin?: (number|null);
    }

    /** Represents a SettleInfo. */
    class SettleInfo implements ISettleInfo {

        /**
         * Constructs a new SettleInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.ISettleInfo);

        /** SettleInfo fan. */
        public fan: number;

        /** SettleInfo bei. */
        public bei: number;

        /** SettleInfo bWin. */
        public bWin: number;

        /** SettleInfo fanInfo. */
        public fanInfo: mahjong_common.IFanInfo[];

        /** SettleInfo turnExp. */
        public turnExp: (number|Long);

        /** SettleInfo winMoney. */
        public winMoney: (number|Long);

        /** SettleInfo turnMoney. */
        public turnMoney: (number|Long);

        /** SettleInfo moneyItemList. */
        public moneyItemList: mahjong_common.ISettleMoney[];

        /** SettleInfo isBroked. */
        public isBroked: number;

        /** SettleInfo isLessWin. */
        public isLessWin: number;

        /**
         * Creates a new SettleInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleInfo instance
         */
        public static create(properties?: mahjong_common.ISettleInfo): mahjong_common.SettleInfo;

        /**
         * Encodes the specified SettleInfo message. Does not implicitly {@link mahjong_common.SettleInfo.verify|verify} messages.
         * @param message SettleInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ISettleInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleInfo message, length delimited. Does not implicitly {@link mahjong_common.SettleInfo.verify|verify} messages.
         * @param message SettleInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ISettleInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.SettleInfo;

        /**
         * Decodes a SettleInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.SettleInfo;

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
        constructor(properties?: mahjong_common.ISettleMoney);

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
        public static create(properties?: mahjong_common.ISettleMoney): mahjong_common.SettleMoney;

        /**
         * Encodes the specified SettleMoney message. Does not implicitly {@link mahjong_common.SettleMoney.verify|verify} messages.
         * @param message SettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ISettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleMoney message, length delimited. Does not implicitly {@link mahjong_common.SettleMoney.verify|verify} messages.
         * @param message SettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ISettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleMoney message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.SettleMoney;

        /**
         * Decodes a SettleMoney message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.SettleMoney;

        /**
         * Verifies a SettleMoney message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a ChiPengGangGroup. */
    interface IChiPengGangGroup {

        /** ChiPengGangGroup opCode */
        opCode?: (number|Long|null);

        /** ChiPengGangGroup cards */
        cards?: (number[]|null);

        /** ChiPengGangGroup extern */
        extern?: (string|null);
    }

    /** Represents a ChiPengGangGroup. */
    class ChiPengGangGroup implements IChiPengGangGroup {

        /**
         * Constructs a new ChiPengGangGroup.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IChiPengGangGroup);

        /** ChiPengGangGroup opCode. */
        public opCode: (number|Long);

        /** ChiPengGangGroup cards. */
        public cards: number[];

        /** ChiPengGangGroup extern. */
        public extern: string;

        /**
         * Creates a new ChiPengGangGroup instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChiPengGangGroup instance
         */
        public static create(properties?: mahjong_common.IChiPengGangGroup): mahjong_common.ChiPengGangGroup;

        /**
         * Encodes the specified ChiPengGangGroup message. Does not implicitly {@link mahjong_common.ChiPengGangGroup.verify|verify} messages.
         * @param message ChiPengGangGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IChiPengGangGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified ChiPengGangGroup message, length delimited. Does not implicitly {@link mahjong_common.ChiPengGangGroup.verify|verify} messages.
         * @param message ChiPengGangGroup message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IChiPengGangGroup, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a ChiPengGangGroup message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChiPengGangGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.ChiPengGangGroup;

        /**
         * Decodes a ChiPengGangGroup message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChiPengGangGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.ChiPengGangGroup;

        /**
         * Verifies a ChiPengGangGroup message.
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

        /** PlayerInfo tingOpcode */
        tingOpcode?: (number|null);

        /** PlayerInfo tryTingOpcode */
        tryTingOpcode?: (number|null);

        /** PlayerInfo isOnline */
        isOnline?: (number|null);

        /** PlayerInfo userInfo */
        userInfo?: (string|null);

        /** PlayerInfo money */
        money?: (number|Long|null);

        /** PlayerInfo cardCount */
        cardCount?: (number|null);

        /** PlayerInfo handCards */
        handCards?: (number[]|null);

        /** PlayerInfo groups */
        groups?: (mahjong_common.IChiPengGangGroup[]|null);

        /** PlayerInfo outCards */
        outCards?: (mahjong_common.ICard[]|null);

        /** PlayerInfo settle */
        settle?: (mahjong_common.ISettleInfo|null);

        /** PlayerInfo exp */
        exp?: (number|Long|null);

        /** PlayerInfo status */
        status?: (number|null);

        /** PlayerInfo totalFan */
        totalFan?: (number|null);

        /** PlayerInfo totalBei */
        totalBei?: (number|null);

        /** PlayerInfo outLaizi */
        outLaizi?: (number|null);

        /** PlayerInfo hadLaizi */
        hadLaizi?: (number|null);
    }

    /** Represents a PlayerInfo. */
    class PlayerInfo implements IPlayerInfo {

        /**
         * Constructs a new PlayerInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IPlayerInfo);

        /** PlayerInfo seatId. */
        public seatId: number;

        /** PlayerInfo userId. */
        public userId: (number|Long);

        /** PlayerInfo isReady. */
        public isReady: number;

        /** PlayerInfo isAi. */
        public isAi: number;

        /** PlayerInfo tingOpcode. */
        public tingOpcode: number;

        /** PlayerInfo tryTingOpcode. */
        public tryTingOpcode: number;

        /** PlayerInfo isOnline. */
        public isOnline: number;

        /** PlayerInfo userInfo. */
        public userInfo: string;

        /** PlayerInfo money. */
        public money: (number|Long);

        /** PlayerInfo cardCount. */
        public cardCount: number;

        /** PlayerInfo handCards. */
        public handCards: number[];

        /** PlayerInfo groups. */
        public groups: mahjong_common.IChiPengGangGroup[];

        /** PlayerInfo outCards. */
        public outCards: mahjong_common.ICard[];

        /** PlayerInfo settle. */
        public settle?: (mahjong_common.ISettleInfo|null);

        /** PlayerInfo exp. */
        public exp: (number|Long);

        /** PlayerInfo status. */
        public status: number;

        /** PlayerInfo totalFan. */
        public totalFan: number;

        /** PlayerInfo totalBei. */
        public totalBei: number;

        /** PlayerInfo outLaizi. */
        public outLaizi: number;

        /** PlayerInfo hadLaizi. */
        public hadLaizi: number;

        /**
         * Creates a new PlayerInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerInfo instance
         */
        public static create(properties?: mahjong_common.IPlayerInfo): mahjong_common.PlayerInfo;

        /**
         * Encodes the specified PlayerInfo message. Does not implicitly {@link mahjong_common.PlayerInfo.verify|verify} messages.
         * @param message PlayerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IPlayerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PlayerInfo message, length delimited. Does not implicitly {@link mahjong_common.PlayerInfo.verify|verify} messages.
         * @param message PlayerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IPlayerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.PlayerInfo;

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.PlayerInfo;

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
        constructor(properties?: mahjong_common.ITimerInfo);

        /** TimerInfo timerId. */
        public timerId: number;

        /** TimerInfo timeout. */
        public timeout: number;

        /**
         * Creates a new TimerInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TimerInfo instance
         */
        public static create(properties?: mahjong_common.ITimerInfo): mahjong_common.TimerInfo;

        /**
         * Encodes the specified TimerInfo message. Does not implicitly {@link mahjong_common.TimerInfo.verify|verify} messages.
         * @param message TimerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ITimerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified TimerInfo message, length delimited. Does not implicitly {@link mahjong_common.TimerInfo.verify|verify} messages.
         * @param message TimerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ITimerInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a TimerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.TimerInfo;

        /**
         * Decodes a TimerInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.TimerInfo;

        /**
         * Verifies a TimerInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a RoomInfo. */
    interface IRoomInfo {

        /** RoomInfo tai */
        tai?: (number|Long|null);

        /** RoomInfo di */
        di?: (number|Long|null);

        /** RoomInfo bankSeatId */
        bankSeatId?: (number|null);

        /** RoomInfo dice1 */
        dice1?: (number|null);

        /** RoomInfo dice2 */
        dice2?: (number|null);

        /** RoomInfo remainCardCount */
        remainCardCount?: (number|null);

        /** RoomInfo roomLevel */
        roomLevel?: (number|null);

        /** RoomInfo timerInfoList */
        timerInfoList?: (mahjong_common.ITimerInfo[]|null);

        /** RoomInfo gangUserNum */
        gangUserNum?: (number|null);

        /** RoomInfo gangNum */
        gangNum?: (number|null);

        /** RoomInfo isHuang */
        isHuang?: (number|null);

        /** RoomInfo extendInfo */
        extendInfo?: (string|null);
    }

    /** Represents a RoomInfo. */
    class RoomInfo implements IRoomInfo {

        /**
         * Constructs a new RoomInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IRoomInfo);

        /** RoomInfo tai. */
        public tai: (number|Long);

        /** RoomInfo di. */
        public di: (number|Long);

        /** RoomInfo bankSeatId. */
        public bankSeatId: number;

        /** RoomInfo dice1. */
        public dice1: number;

        /** RoomInfo dice2. */
        public dice2: number;

        /** RoomInfo remainCardCount. */
        public remainCardCount: number;

        /** RoomInfo roomLevel. */
        public roomLevel: number;

        /** RoomInfo timerInfoList. */
        public timerInfoList: mahjong_common.ITimerInfo[];

        /** RoomInfo gangUserNum. */
        public gangUserNum: number;

        /** RoomInfo gangNum. */
        public gangNum: number;

        /** RoomInfo isHuang. */
        public isHuang: number;

        /** RoomInfo extendInfo. */
        public extendInfo: string;

        /**
         * Creates a new RoomInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RoomInfo instance
         */
        public static create(properties?: mahjong_common.IRoomInfo): mahjong_common.RoomInfo;

        /**
         * Encodes the specified RoomInfo message. Does not implicitly {@link mahjong_common.RoomInfo.verify|verify} messages.
         * @param message RoomInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IRoomInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified RoomInfo message, length delimited. Does not implicitly {@link mahjong_common.RoomInfo.verify|verify} messages.
         * @param message RoomInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IRoomInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a RoomInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.RoomInfo;

        /**
         * Decodes a RoomInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.RoomInfo;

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
        fanInfo?: (mahjong_common.IFanInfo[]|null);

        /** OnceSettleMoney name */
        name?: (string|null);
    }

    /** Represents an OnceSettleMoney. */
    class OnceSettleMoney implements IOnceSettleMoney {

        /**
         * Constructs a new OnceSettleMoney.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IOnceSettleMoney);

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
        public fanInfo: mahjong_common.IFanInfo[];

        /** OnceSettleMoney name. */
        public name: string;

        /**
         * Creates a new OnceSettleMoney instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OnceSettleMoney instance
         */
        public static create(properties?: mahjong_common.IOnceSettleMoney): mahjong_common.OnceSettleMoney;

        /**
         * Encodes the specified OnceSettleMoney message. Does not implicitly {@link mahjong_common.OnceSettleMoney.verify|verify} messages.
         * @param message OnceSettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IOnceSettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified OnceSettleMoney message, length delimited. Does not implicitly {@link mahjong_common.OnceSettleMoney.verify|verify} messages.
         * @param message OnceSettleMoney message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IOnceSettleMoney, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.OnceSettleMoney;

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.OnceSettleMoney;

        /**
         * Verifies an OnceSettleMoney message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a PlayerStatus. */
    interface IPlayerStatus {

        /** PlayerStatus seatId */
        seatId?: (number|null);

        /** PlayerStatus userId */
        userId?: (number|Long|null);

        /** PlayerStatus status */
        status?: (number|null);

        /** PlayerStatus income */
        income?: (number|Long|null);

        /** PlayerStatus isBankrupt */
        isBankrupt?: (number|null);

        /** PlayerStatus money */
        money?: (number|Long|null);

        /** PlayerStatus handCards */
        handCards?: (number[]|null);

        /** PlayerStatus groups */
        groups?: (mahjong_common.IChiPengGangGroup[]|null);

        /** PlayerStatus isExit */
        isExit?: (number|null);

        /** PlayerStatus optType */
        optType?: (number|null);
    }

    /** Represents a PlayerStatus. */
    class PlayerStatus implements IPlayerStatus {

        /**
         * Constructs a new PlayerStatus.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IPlayerStatus);

        /** PlayerStatus seatId. */
        public seatId: number;

        /** PlayerStatus userId. */
        public userId: (number|Long);

        /** PlayerStatus status. */
        public status: number;

        /** PlayerStatus income. */
        public income: (number|Long);

        /** PlayerStatus isBankrupt. */
        public isBankrupt: number;

        /** PlayerStatus money. */
        public money: (number|Long);

        /** PlayerStatus handCards. */
        public handCards: number[];

        /** PlayerStatus groups. */
        public groups: mahjong_common.IChiPengGangGroup[];

        /** PlayerStatus isExit. */
        public isExit: number;

        /** PlayerStatus optType. */
        public optType: number;

        /**
         * Creates a new PlayerStatus instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerStatus instance
         */
        public static create(properties?: mahjong_common.IPlayerStatus): mahjong_common.PlayerStatus;

        /**
         * Encodes the specified PlayerStatus message. Does not implicitly {@link mahjong_common.PlayerStatus.verify|verify} messages.
         * @param message PlayerStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IPlayerStatus, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PlayerStatus message, length delimited. Does not implicitly {@link mahjong_common.PlayerStatus.verify|verify} messages.
         * @param message PlayerStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IPlayerStatus, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PlayerStatus message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.PlayerStatus;

        /**
         * Decodes a PlayerStatus message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.PlayerStatus;

        /**
         * Verifies a PlayerStatus message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a SettleDetails. */
    interface ISettleDetails {

        /** SettleDetails optType */
        optType?: (number|null);

        /** SettleDetails seatId */
        seatId?: (number[]|null);

        /** SettleDetails money */
        money?: (number|Long|null);

        /** SettleDetails bei */
        bei?: (number|null);
    }

    /** Represents a SettleDetails. */
    class SettleDetails implements ISettleDetails {

        /**
         * Constructs a new SettleDetails.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.ISettleDetails);

        /** SettleDetails optType. */
        public optType: number;

        /** SettleDetails seatId. */
        public seatId: number[];

        /** SettleDetails money. */
        public money: (number|Long);

        /** SettleDetails bei. */
        public bei: number;

        /**
         * Creates a new SettleDetails instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SettleDetails instance
         */
        public static create(properties?: mahjong_common.ISettleDetails): mahjong_common.SettleDetails;

        /**
         * Encodes the specified SettleDetails message. Does not implicitly {@link mahjong_common.SettleDetails.verify|verify} messages.
         * @param message SettleDetails message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.ISettleDetails, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified SettleDetails message, length delimited. Does not implicitly {@link mahjong_common.SettleDetails.verify|verify} messages.
         * @param message SettleDetails message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.ISettleDetails, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a SettleDetails message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SettleDetails
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.SettleDetails;

        /**
         * Decodes a SettleDetails message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SettleDetails
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.SettleDetails;

        /**
         * Verifies a SettleDetails message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a BloodSettleInfo. */
    interface IBloodSettleInfo {

        /** BloodSettleInfo seatId */
        seatId?: (number|null);

        /** BloodSettleInfo money */
        money?: (number|Long|null);
    }

    /** Represents a BloodSettleInfo. */
    class BloodSettleInfo implements IBloodSettleInfo {

        /**
         * Constructs a new BloodSettleInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_common.IBloodSettleInfo);

        /** BloodSettleInfo seatId. */
        public seatId: number;

        /** BloodSettleInfo money. */
        public money: (number|Long);

        /**
         * Creates a new BloodSettleInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BloodSettleInfo instance
         */
        public static create(properties?: mahjong_common.IBloodSettleInfo): mahjong_common.BloodSettleInfo;

        /**
         * Encodes the specified BloodSettleInfo message. Does not implicitly {@link mahjong_common.BloodSettleInfo.verify|verify} messages.
         * @param message BloodSettleInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_common.IBloodSettleInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified BloodSettleInfo message, length delimited. Does not implicitly {@link mahjong_common.BloodSettleInfo.verify|verify} messages.
         * @param message BloodSettleInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_common.IBloodSettleInfo, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a BloodSettleInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BloodSettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_common.BloodSettleInfo;

        /**
         * Decodes a BloodSettleInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BloodSettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_common.BloodSettleInfo;

        /**
         * Verifies a BloodSettleInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }
}

/** Namespace mahjong_region. */
declare namespace mahjong_region {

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
        constructor(properties?: mahjong_region.IUserPaoQian);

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
        public static create(properties?: mahjong_region.IUserPaoQian): mahjong_region.UserPaoQian;

        /**
         * Encodes the specified UserPaoQian message. Does not implicitly {@link mahjong_region.UserPaoQian.verify|verify} messages.
         * @param message UserPaoQian message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_region.IUserPaoQian, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified UserPaoQian message, length delimited. Does not implicitly {@link mahjong_region.UserPaoQian.verify|verify} messages.
         * @param message UserPaoQian message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_region.IUserPaoQian, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_region.UserPaoQian;

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_region.UserPaoQian;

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
    }

    /** Represents a PaoQianOption. */
    class PaoQianOption implements IPaoQianOption {

        /**
         * Constructs a new PaoQianOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_region.IPaoQianOption);

        /** PaoQianOption options. */
        public options: number[];

        /**
         * Creates a new PaoQianOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PaoQianOption instance
         */
        public static create(properties?: mahjong_region.IPaoQianOption): mahjong_region.PaoQianOption;

        /**
         * Encodes the specified PaoQianOption message. Does not implicitly {@link mahjong_region.PaoQianOption.verify|verify} messages.
         * @param message PaoQianOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_region.IPaoQianOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified PaoQianOption message, length delimited. Does not implicitly {@link mahjong_region.PaoQianOption.verify|verify} messages.
         * @param message PaoQianOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_region.IPaoQianOption, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_region.PaoQianOption;

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_region.PaoQianOption;

        /**
         * Verifies a PaoQianOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a DoubleCards. */
    interface IDoubleCards {

        /** DoubleCards banker */
        banker?: (number|null);

        /** DoubleCards doubleCards */
        doubleCards?: (number[]|null);

        /** DoubleCards winners */
        winners?: (number[]|null);

        /** DoubleCards zhongmaCards */
        zhongmaCards?: (number[]|null);

        /** DoubleCards nBlood */
        nBlood?: (number|null);
    }

    /** Represents a DoubleCards. */
    class DoubleCards implements IDoubleCards {

        /**
         * Constructs a new DoubleCards.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_region.IDoubleCards);

        /** DoubleCards banker. */
        public banker: number;

        /** DoubleCards doubleCards. */
        public doubleCards: number[];

        /** DoubleCards winners. */
        public winners: number[];

        /** DoubleCards zhongmaCards. */
        public zhongmaCards: number[];

        /** DoubleCards nBlood. */
        public nBlood: number;

        /**
         * Creates a new DoubleCards instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DoubleCards instance
         */
        public static create(properties?: mahjong_region.IDoubleCards): mahjong_region.DoubleCards;

        /**
         * Encodes the specified DoubleCards message. Does not implicitly {@link mahjong_region.DoubleCards.verify|verify} messages.
         * @param message DoubleCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_region.IDoubleCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified DoubleCards message, length delimited. Does not implicitly {@link mahjong_region.DoubleCards.verify|verify} messages.
         * @param message DoubleCards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_region.IDoubleCards, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a DoubleCards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DoubleCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_region.DoubleCards;

        /**
         * Decodes a DoubleCards message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DoubleCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_region.DoubleCards;

        /**
         * Verifies a DoubleCards message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }

    /** Properties of a jiangmalimit. */
    interface Ijiangmalimit {

        /** jiangmalimit limit */
        limit?: (number|null);
    }

    /** Represents a jiangmalimit. */
    class jiangmalimit implements Ijiangmalimit {

        /**
         * Constructs a new jiangmalimit.
         * @param [properties] Properties to set
         */
        constructor(properties?: mahjong_region.Ijiangmalimit);

        /** jiangmalimit limit. */
        public limit: number;

        /**
         * Creates a new jiangmalimit instance using the specified properties.
         * @param [properties] Properties to set
         * @returns jiangmalimit instance
         */
        public static create(properties?: mahjong_region.Ijiangmalimit): mahjong_region.jiangmalimit;

        /**
         * Encodes the specified jiangmalimit message. Does not implicitly {@link mahjong_region.jiangmalimit.verify|verify} messages.
         * @param message jiangmalimit message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: mahjong_region.Ijiangmalimit, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Encodes the specified jiangmalimit message, length delimited. Does not implicitly {@link mahjong_region.jiangmalimit.verify|verify} messages.
         * @param message jiangmalimit message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: mahjong_region.Ijiangmalimit, writer?: protobuf.Writer): protobuf.Writer;

        /**
         * Decodes a jiangmalimit message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns jiangmalimit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: (protobuf.Reader|Uint8Array), length?: number): mahjong_region.jiangmalimit;

        /**
         * Decodes a jiangmalimit message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns jiangmalimit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: (protobuf.Reader|Uint8Array)): mahjong_region.jiangmalimit;

        /**
         * Verifies a jiangmalimit message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);
    }
}
