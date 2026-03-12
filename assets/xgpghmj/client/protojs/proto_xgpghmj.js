 (function(global){global.$protobuf = global.protobuf;
$protobuf.roots.default=global;})(typeof window !== "undefined" && window|| typeof global !== "undefined" && global|| typeof self   !== "undefined" && self|| this)
// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.mahjong = (function() {

    /**
     * Namespace mahjong.
     * @exports mahjong
     * @namespace
     */
    var mahjong = {};

    mahjong.UserLoginRoom = (function() {

        /**
         * Properties of a UserLoginRoom.
         * @memberof mahjong
         * @interface IUserLoginRoom
         * @property {number|Long|null} [tai] UserLoginRoom tai
         * @property {number|Long|null} [di] UserLoginRoom di
         * @property {number|null} [mySeatId] UserLoginRoom mySeatId
         * @property {number|Long|null} [myMoney] UserLoginRoom myMoney
         * @property {Array.<mahjong_common.IPlayerInfo>|null} [players] UserLoginRoom players
         * @property {number|null} [room_level] UserLoginRoom room_level
         * @property {Array.<mahjong_common.ITimerInfo>|null} [timerInfoList] UserLoginRoom timerInfoList
         * @property {string|null} [extendInfo] UserLoginRoom extendInfo
         * @property {string|null} [version] UserLoginRoom version
         * @property {number|null} [bloodOpen] UserLoginRoom bloodOpen
         * @property {number|null} [isZimoMode] UserLoginRoom isZimoMode
         * @property {number|null} [isWildCardMode] UserLoginRoom isWildCardMode
         * @property {number|null} [isPrivateRoom] UserLoginRoom isPrivateRoom
         * @property {string|null} [privateRoomParam] UserLoginRoom privateRoomParam
         * @property {number|null} [getOutCountdown] UserLoginRoom getOutCountdown
         * @property {number|null} [isBugMode] UserLoginRoom isBugMode
         */

        /**
         * Constructs a new UserLoginRoom.
         * @memberof mahjong
         * @classdesc Represents a UserLoginRoom.
         * @implements IUserLoginRoom
         * @constructor
         * @param {mahjong.IUserLoginRoom=} [properties] Properties to set
         */
        function UserLoginRoom(properties) {
            this.players = [];
            this.timerInfoList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserLoginRoom tai.
         * @member {number|Long} tai
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.tai = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserLoginRoom di.
         * @member {number|Long} di
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.di = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserLoginRoom mySeatId.
         * @member {number} mySeatId
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.mySeatId = 0;

        /**
         * UserLoginRoom myMoney.
         * @member {number|Long} myMoney
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.myMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserLoginRoom players.
         * @member {Array.<mahjong_common.IPlayerInfo>} players
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.players = $util.emptyArray;

        /**
         * UserLoginRoom room_level.
         * @member {number} room_level
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.room_level = 0;

        /**
         * UserLoginRoom timerInfoList.
         * @member {Array.<mahjong_common.ITimerInfo>} timerInfoList
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.timerInfoList = $util.emptyArray;

        /**
         * UserLoginRoom extendInfo.
         * @member {string} extendInfo
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.extendInfo = "";

        /**
         * UserLoginRoom version.
         * @member {string} version
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.version = "";

        /**
         * UserLoginRoom bloodOpen.
         * @member {number} bloodOpen
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.bloodOpen = 0;

        /**
         * UserLoginRoom isZimoMode.
         * @member {number} isZimoMode
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.isZimoMode = 0;

        /**
         * UserLoginRoom isWildCardMode.
         * @member {number} isWildCardMode
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.isWildCardMode = 0;

        /**
         * UserLoginRoom isPrivateRoom.
         * @member {number} isPrivateRoom
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.isPrivateRoom = 0;

        /**
         * UserLoginRoom privateRoomParam.
         * @member {string} privateRoomParam
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.privateRoomParam = "";

        /**
         * UserLoginRoom getOutCountdown.
         * @member {number} getOutCountdown
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.getOutCountdown = 0;

        /**
         * UserLoginRoom isBugMode.
         * @member {number} isBugMode
         * @memberof mahjong.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.isBugMode = 0;

        /**
         * Creates a new UserLoginRoom instance using the specified properties.
         * @function create
         * @memberof mahjong.UserLoginRoom
         * @static
         * @param {mahjong.IUserLoginRoom=} [properties] Properties to set
         * @returns {mahjong.UserLoginRoom} UserLoginRoom instance
         */
        UserLoginRoom.create = function create(properties) {
            return new UserLoginRoom(properties);
        };

        /**
         * Encodes the specified UserLoginRoom message. Does not implicitly {@link mahjong.UserLoginRoom.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserLoginRoom
         * @static
         * @param {mahjong.IUserLoginRoom} message UserLoginRoom message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginRoom.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.tai != null && message.hasOwnProperty("tai"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.tai);
            if (message.di != null && message.hasOwnProperty("di"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.di);
            if (message.mySeatId != null && message.hasOwnProperty("mySeatId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.mySeatId);
            if (message.myMoney != null && message.hasOwnProperty("myMoney"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.myMoney);
            if (message.players != null && message.players.length)
                for (var i = 0; i < message.players.length; ++i)
                    $root.mahjong_common.PlayerInfo.encode(message.players[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.room_level != null && message.hasOwnProperty("room_level"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.room_level);
            if (message.timerInfoList != null && message.timerInfoList.length)
                for (var i = 0; i < message.timerInfoList.length; ++i)
                    $root.mahjong_common.TimerInfo.encode(message.timerInfoList[i], writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.extendInfo);
            if (message.version != null && message.hasOwnProperty("version"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.version);
            if (message.bloodOpen != null && message.hasOwnProperty("bloodOpen"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.bloodOpen);
            if (message.isZimoMode != null && message.hasOwnProperty("isZimoMode"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.isZimoMode);
            if (message.isWildCardMode != null && message.hasOwnProperty("isWildCardMode"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.isWildCardMode);
            if (message.isPrivateRoom != null && message.hasOwnProperty("isPrivateRoom"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.isPrivateRoom);
            if (message.privateRoomParam != null && message.hasOwnProperty("privateRoomParam"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.privateRoomParam);
            if (message.getOutCountdown != null && message.hasOwnProperty("getOutCountdown"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.getOutCountdown);
            if (message.isBugMode != null && message.hasOwnProperty("isBugMode"))
                writer.uint32(/* id 16, wireType 0 =*/128).int32(message.isBugMode);
            return writer;
        };

        /**
         * Encodes the specified UserLoginRoom message, length delimited. Does not implicitly {@link mahjong.UserLoginRoom.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserLoginRoom
         * @static
         * @param {mahjong.IUserLoginRoom} message UserLoginRoom message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginRoom.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserLoginRoom
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserLoginRoom} UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginRoom.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserLoginRoom();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.tai = reader.int64();
                    break;
                case 2:
                    message.di = reader.int64();
                    break;
                case 3:
                    message.mySeatId = reader.int32();
                    break;
                case 4:
                    message.myMoney = reader.int64();
                    break;
                case 5:
                    if (!(message.players && message.players.length))
                        message.players = [];
                    message.players.push($root.mahjong_common.PlayerInfo.decode(reader, reader.uint32()));
                    break;
                case 6:
                    message.room_level = reader.int32();
                    break;
                case 7:
                    if (!(message.timerInfoList && message.timerInfoList.length))
                        message.timerInfoList = [];
                    message.timerInfoList.push($root.mahjong_common.TimerInfo.decode(reader, reader.uint32()));
                    break;
                case 8:
                    message.extendInfo = reader.string();
                    break;
                case 9:
                    message.version = reader.string();
                    break;
                case 10:
                    message.bloodOpen = reader.int32();
                    break;
                case 11:
                    message.isZimoMode = reader.int32();
                    break;
                case 12:
                    message.isWildCardMode = reader.int32();
                    break;
                case 13:
                    message.isPrivateRoom = reader.int32();
                    break;
                case 14:
                    message.privateRoomParam = reader.string();
                    break;
                case 15:
                    message.getOutCountdown = reader.int32();
                    break;
                case 16:
                    message.isBugMode = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserLoginRoom
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserLoginRoom} UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginRoom.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserLoginRoom message.
         * @function verify
         * @memberof mahjong.UserLoginRoom
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserLoginRoom.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.tai != null && message.hasOwnProperty("tai"))
                if (!$util.isInteger(message.tai) && !(message.tai && $util.isInteger(message.tai.low) && $util.isInteger(message.tai.high)))
                    return "tai: integer|Long expected";
            if (message.di != null && message.hasOwnProperty("di"))
                if (!$util.isInteger(message.di) && !(message.di && $util.isInteger(message.di.low) && $util.isInteger(message.di.high)))
                    return "di: integer|Long expected";
            if (message.mySeatId != null && message.hasOwnProperty("mySeatId"))
                if (!$util.isInteger(message.mySeatId))
                    return "mySeatId: integer expected";
            if (message.myMoney != null && message.hasOwnProperty("myMoney"))
                if (!$util.isInteger(message.myMoney) && !(message.myMoney && $util.isInteger(message.myMoney.low) && $util.isInteger(message.myMoney.high)))
                    return "myMoney: integer|Long expected";
            if (message.players != null && message.hasOwnProperty("players")) {
                if (!Array.isArray(message.players))
                    return "players: array expected";
                for (var i = 0; i < message.players.length; ++i) {
                    var error = $root.mahjong_common.PlayerInfo.verify(message.players[i]);
                    if (error)
                        return "players." + error;
                }
            }
            if (message.room_level != null && message.hasOwnProperty("room_level"))
                if (!$util.isInteger(message.room_level))
                    return "room_level: integer expected";
            if (message.timerInfoList != null && message.hasOwnProperty("timerInfoList")) {
                if (!Array.isArray(message.timerInfoList))
                    return "timerInfoList: array expected";
                for (var i = 0; i < message.timerInfoList.length; ++i) {
                    var error = $root.mahjong_common.TimerInfo.verify(message.timerInfoList[i]);
                    if (error)
                        return "timerInfoList." + error;
                }
            }
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            if (message.version != null && message.hasOwnProperty("version"))
                if (!$util.isString(message.version))
                    return "version: string expected";
            if (message.bloodOpen != null && message.hasOwnProperty("bloodOpen"))
                if (!$util.isInteger(message.bloodOpen))
                    return "bloodOpen: integer expected";
            if (message.isZimoMode != null && message.hasOwnProperty("isZimoMode"))
                if (!$util.isInteger(message.isZimoMode))
                    return "isZimoMode: integer expected";
            if (message.isWildCardMode != null && message.hasOwnProperty("isWildCardMode"))
                if (!$util.isInteger(message.isWildCardMode))
                    return "isWildCardMode: integer expected";
            if (message.isPrivateRoom != null && message.hasOwnProperty("isPrivateRoom"))
                if (!$util.isInteger(message.isPrivateRoom))
                    return "isPrivateRoom: integer expected";
            if (message.privateRoomParam != null && message.hasOwnProperty("privateRoomParam"))
                if (!$util.isString(message.privateRoomParam))
                    return "privateRoomParam: string expected";
            if (message.getOutCountdown != null && message.hasOwnProperty("getOutCountdown"))
                if (!$util.isInteger(message.getOutCountdown))
                    return "getOutCountdown: integer expected";
            if (message.isBugMode != null && message.hasOwnProperty("isBugMode"))
                if (!$util.isInteger(message.isBugMode))
                    return "isBugMode: integer expected";
            return null;
        };

        return UserLoginRoom;
    })();

    mahjong.GameStart = (function() {

        /**
         * Properties of a GameStart.
         * @memberof mahjong
         * @interface IGameStart
         * @property {number|null} [bankSeatId] GameStart bankSeatId
         * @property {number|null} [dice1] GameStart dice1
         * @property {number|null} [dice2] GameStart dice2
         * @property {number|null} [cardCount] GameStart cardCount
         * @property {number|null} [dice3] GameStart dice3
         * @property {number|null} [dice4] GameStart dice4
         * @property {Array.<number|Long>|null} [moneys] GameStart moneys
         * @property {Array.<number>|null} [dices] GameStart dices
         */

        /**
         * Constructs a new GameStart.
         * @memberof mahjong
         * @classdesc Represents a GameStart.
         * @implements IGameStart
         * @constructor
         * @param {mahjong.IGameStart=} [properties] Properties to set
         */
        function GameStart(properties) {
            this.moneys = [];
            this.dices = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GameStart bankSeatId.
         * @member {number} bankSeatId
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.bankSeatId = 0;

        /**
         * GameStart dice1.
         * @member {number} dice1
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.dice1 = 0;

        /**
         * GameStart dice2.
         * @member {number} dice2
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.dice2 = 0;

        /**
         * GameStart cardCount.
         * @member {number} cardCount
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.cardCount = 0;

        /**
         * GameStart dice3.
         * @member {number} dice3
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.dice3 = 0;

        /**
         * GameStart dice4.
         * @member {number} dice4
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.dice4 = 0;

        /**
         * GameStart moneys.
         * @member {Array.<number|Long>} moneys
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.moneys = $util.emptyArray;

        /**
         * GameStart dices.
         * @member {Array.<number>} dices
         * @memberof mahjong.GameStart
         * @instance
         */
        GameStart.prototype.dices = $util.emptyArray;

        /**
         * Creates a new GameStart instance using the specified properties.
         * @function create
         * @memberof mahjong.GameStart
         * @static
         * @param {mahjong.IGameStart=} [properties] Properties to set
         * @returns {mahjong.GameStart} GameStart instance
         */
        GameStart.create = function create(properties) {
            return new GameStart(properties);
        };

        /**
         * Encodes the specified GameStart message. Does not implicitly {@link mahjong.GameStart.verify|verify} messages.
         * @function encode
         * @memberof mahjong.GameStart
         * @static
         * @param {mahjong.IGameStart} message GameStart message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameStart.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.bankSeatId);
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dice1);
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.dice2);
            if (message.cardCount != null && message.hasOwnProperty("cardCount"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.cardCount);
            if (message.dice3 != null && message.hasOwnProperty("dice3"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.dice3);
            if (message.dice4 != null && message.hasOwnProperty("dice4"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.dice4);
            if (message.moneys != null && message.moneys.length)
                for (var i = 0; i < message.moneys.length; ++i)
                    writer.uint32(/* id 7, wireType 0 =*/56).int64(message.moneys[i]);
            if (message.dices != null && message.dices.length)
                for (var i = 0; i < message.dices.length; ++i)
                    writer.uint32(/* id 8, wireType 0 =*/64).int32(message.dices[i]);
            return writer;
        };

        /**
         * Encodes the specified GameStart message, length delimited. Does not implicitly {@link mahjong.GameStart.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.GameStart
         * @static
         * @param {mahjong.IGameStart} message GameStart message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameStart.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GameStart message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.GameStart
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.GameStart} GameStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameStart.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.GameStart();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.bankSeatId = reader.int32();
                    break;
                case 2:
                    message.dice1 = reader.int32();
                    break;
                case 3:
                    message.dice2 = reader.int32();
                    break;
                case 4:
                    message.cardCount = reader.int32();
                    break;
                case 5:
                    message.dice3 = reader.int32();
                    break;
                case 6:
                    message.dice4 = reader.int32();
                    break;
                case 7:
                    if (!(message.moneys && message.moneys.length))
                        message.moneys = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.moneys.push(reader.int64());
                    } else
                        message.moneys.push(reader.int64());
                    break;
                case 8:
                    if (!(message.dices && message.dices.length))
                        message.dices = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.dices.push(reader.int32());
                    } else
                        message.dices.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GameStart message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.GameStart
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.GameStart} GameStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameStart.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GameStart message.
         * @function verify
         * @memberof mahjong.GameStart
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GameStart.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                if (!$util.isInteger(message.bankSeatId))
                    return "bankSeatId: integer expected";
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                if (!$util.isInteger(message.dice1))
                    return "dice1: integer expected";
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                if (!$util.isInteger(message.dice2))
                    return "dice2: integer expected";
            if (message.cardCount != null && message.hasOwnProperty("cardCount"))
                if (!$util.isInteger(message.cardCount))
                    return "cardCount: integer expected";
            if (message.dice3 != null && message.hasOwnProperty("dice3"))
                if (!$util.isInteger(message.dice3))
                    return "dice3: integer expected";
            if (message.dice4 != null && message.hasOwnProperty("dice4"))
                if (!$util.isInteger(message.dice4))
                    return "dice4: integer expected";
            if (message.moneys != null && message.hasOwnProperty("moneys")) {
                if (!Array.isArray(message.moneys))
                    return "moneys: array expected";
                for (var i = 0; i < message.moneys.length; ++i)
                    if (!$util.isInteger(message.moneys[i]) && !(message.moneys[i] && $util.isInteger(message.moneys[i].low) && $util.isInteger(message.moneys[i].high)))
                        return "moneys: integer|Long[] expected";
            }
            if (message.dices != null && message.hasOwnProperty("dices")) {
                if (!Array.isArray(message.dices))
                    return "dices: array expected";
                for (var i = 0; i < message.dices.length; ++i)
                    if (!$util.isInteger(message.dices[i]))
                        return "dices: integer[] expected";
            }
            return null;
        };

        return GameStart;
    })();

    mahjong.HandCards = (function() {

        /**
         * Properties of a HandCards.
         * @memberof mahjong
         * @interface IHandCards
         * @property {Array.<number>|null} [cards] HandCards cards
         */

        /**
         * Constructs a new HandCards.
         * @memberof mahjong
         * @classdesc Represents a HandCards.
         * @implements IHandCards
         * @constructor
         * @param {mahjong.IHandCards=} [properties] Properties to set
         */
        function HandCards(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HandCards cards.
         * @member {Array.<number>} cards
         * @memberof mahjong.HandCards
         * @instance
         */
        HandCards.prototype.cards = $util.emptyArray;

        /**
         * Creates a new HandCards instance using the specified properties.
         * @function create
         * @memberof mahjong.HandCards
         * @static
         * @param {mahjong.IHandCards=} [properties] Properties to set
         * @returns {mahjong.HandCards} HandCards instance
         */
        HandCards.create = function create(properties) {
            return new HandCards(properties);
        };

        /**
         * Encodes the specified HandCards message. Does not implicitly {@link mahjong.HandCards.verify|verify} messages.
         * @function encode
         * @memberof mahjong.HandCards
         * @static
         * @param {mahjong.IHandCards} message HandCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandCards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified HandCards message, length delimited. Does not implicitly {@link mahjong.HandCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.HandCards
         * @static
         * @param {mahjong.IHandCards} message HandCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HandCards message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.HandCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.HandCards} HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.HandCards();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HandCards message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.HandCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.HandCards} HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandCards.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HandCards message.
         * @function verify
         * @memberof mahjong.HandCards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HandCards.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            return null;
        };

        return HandCards;
    })();

    mahjong.DealCardAllUsers = (function() {

        /**
         * Properties of a DealCardAllUsers.
         * @memberof mahjong
         * @interface IDealCardAllUsers
         * @property {Array.<mahjong.IHandCards>|null} [cardList] DealCardAllUsers cardList
         * @property {Array.<number>|null} [cardsCount] DealCardAllUsers cardsCount
         */

        /**
         * Constructs a new DealCardAllUsers.
         * @memberof mahjong
         * @classdesc Represents a DealCardAllUsers.
         * @implements IDealCardAllUsers
         * @constructor
         * @param {mahjong.IDealCardAllUsers=} [properties] Properties to set
         */
        function DealCardAllUsers(properties) {
            this.cardList = [];
            this.cardsCount = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DealCardAllUsers cardList.
         * @member {Array.<mahjong.IHandCards>} cardList
         * @memberof mahjong.DealCardAllUsers
         * @instance
         */
        DealCardAllUsers.prototype.cardList = $util.emptyArray;

        /**
         * DealCardAllUsers cardsCount.
         * @member {Array.<number>} cardsCount
         * @memberof mahjong.DealCardAllUsers
         * @instance
         */
        DealCardAllUsers.prototype.cardsCount = $util.emptyArray;

        /**
         * Creates a new DealCardAllUsers instance using the specified properties.
         * @function create
         * @memberof mahjong.DealCardAllUsers
         * @static
         * @param {mahjong.IDealCardAllUsers=} [properties] Properties to set
         * @returns {mahjong.DealCardAllUsers} DealCardAllUsers instance
         */
        DealCardAllUsers.create = function create(properties) {
            return new DealCardAllUsers(properties);
        };

        /**
         * Encodes the specified DealCardAllUsers message. Does not implicitly {@link mahjong.DealCardAllUsers.verify|verify} messages.
         * @function encode
         * @memberof mahjong.DealCardAllUsers
         * @static
         * @param {mahjong.IDealCardAllUsers} message DealCardAllUsers message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DealCardAllUsers.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cardList != null && message.cardList.length)
                for (var i = 0; i < message.cardList.length; ++i)
                    $root.mahjong.HandCards.encode(message.cardList[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.cardsCount != null && message.cardsCount.length)
                for (var i = 0; i < message.cardsCount.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.cardsCount[i]);
            return writer;
        };

        /**
         * Encodes the specified DealCardAllUsers message, length delimited. Does not implicitly {@link mahjong.DealCardAllUsers.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.DealCardAllUsers
         * @static
         * @param {mahjong.IDealCardAllUsers} message DealCardAllUsers message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DealCardAllUsers.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DealCardAllUsers message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.DealCardAllUsers
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.DealCardAllUsers} DealCardAllUsers
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DealCardAllUsers.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.DealCardAllUsers();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cardList && message.cardList.length))
                        message.cardList = [];
                    message.cardList.push($root.mahjong.HandCards.decode(reader, reader.uint32()));
                    break;
                case 2:
                    if (!(message.cardsCount && message.cardsCount.length))
                        message.cardsCount = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardsCount.push(reader.int32());
                    } else
                        message.cardsCount.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DealCardAllUsers message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.DealCardAllUsers
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.DealCardAllUsers} DealCardAllUsers
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DealCardAllUsers.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DealCardAllUsers message.
         * @function verify
         * @memberof mahjong.DealCardAllUsers
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DealCardAllUsers.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cardList != null && message.hasOwnProperty("cardList")) {
                if (!Array.isArray(message.cardList))
                    return "cardList: array expected";
                for (var i = 0; i < message.cardList.length; ++i) {
                    var error = $root.mahjong.HandCards.verify(message.cardList[i]);
                    if (error)
                        return "cardList." + error;
                }
            }
            if (message.cardsCount != null && message.hasOwnProperty("cardsCount")) {
                if (!Array.isArray(message.cardsCount))
                    return "cardsCount: array expected";
                for (var i = 0; i < message.cardsCount.length; ++i)
                    if (!$util.isInteger(message.cardsCount[i]))
                        return "cardsCount: integer[] expected";
            }
            return null;
        };

        return DealCardAllUsers;
    })();

    mahjong.DealCard = (function() {

        /**
         * Properties of a DealCard.
         * @memberof mahjong
         * @interface IDealCard
         * @property {Array.<number>|null} [cards] DealCard cards
         * @property {Array.<number>|null} [cardsCount] DealCard cardsCount
         */

        /**
         * Constructs a new DealCard.
         * @memberof mahjong
         * @classdesc Represents a DealCard.
         * @implements IDealCard
         * @constructor
         * @param {mahjong.IDealCard=} [properties] Properties to set
         */
        function DealCard(properties) {
            this.cards = [];
            this.cardsCount = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DealCard cards.
         * @member {Array.<number>} cards
         * @memberof mahjong.DealCard
         * @instance
         */
        DealCard.prototype.cards = $util.emptyArray;

        /**
         * DealCard cardsCount.
         * @member {Array.<number>} cardsCount
         * @memberof mahjong.DealCard
         * @instance
         */
        DealCard.prototype.cardsCount = $util.emptyArray;

        /**
         * Creates a new DealCard instance using the specified properties.
         * @function create
         * @memberof mahjong.DealCard
         * @static
         * @param {mahjong.IDealCard=} [properties] Properties to set
         * @returns {mahjong.DealCard} DealCard instance
         */
        DealCard.create = function create(properties) {
            return new DealCard(properties);
        };

        /**
         * Encodes the specified DealCard message. Does not implicitly {@link mahjong.DealCard.verify|verify} messages.
         * @function encode
         * @memberof mahjong.DealCard
         * @static
         * @param {mahjong.IDealCard} message DealCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DealCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            if (message.cardsCount != null && message.cardsCount.length)
                for (var i = 0; i < message.cardsCount.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.cardsCount[i]);
            return writer;
        };

        /**
         * Encodes the specified DealCard message, length delimited. Does not implicitly {@link mahjong.DealCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.DealCard
         * @static
         * @param {mahjong.IDealCard} message DealCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DealCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DealCard message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.DealCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.DealCard} DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DealCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.DealCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                case 2:
                    if (!(message.cardsCount && message.cardsCount.length))
                        message.cardsCount = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardsCount.push(reader.int32());
                    } else
                        message.cardsCount.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DealCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.DealCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.DealCard} DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DealCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DealCard message.
         * @function verify
         * @memberof mahjong.DealCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DealCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.cardsCount != null && message.hasOwnProperty("cardsCount")) {
                if (!Array.isArray(message.cardsCount))
                    return "cardsCount: array expected";
                for (var i = 0; i < message.cardsCount.length; ++i)
                    if (!$util.isInteger(message.cardsCount[i]))
                        return "cardsCount: integer[] expected";
            }
            return null;
        };

        return DealCard;
    })();

    mahjong.GrabCard = (function() {

        /**
         * Properties of a GrabCard.
         * @memberof mahjong
         * @interface IGrabCard
         * @property {number|null} [seatId] GrabCard seatId
         * @property {number|Long|null} [userId] GrabCard userId
         * @property {number|null} [card] GrabCard card
         * @property {Array.<mahjong_common.IOpGroup>|null} [opGroups] GrabCard opGroups
         * @property {Array.<mahjong_common.ITingInfo>|null} [tingInfos] GrabCard tingInfos
         */

        /**
         * Constructs a new GrabCard.
         * @memberof mahjong
         * @classdesc Represents a GrabCard.
         * @implements IGrabCard
         * @constructor
         * @param {mahjong.IGrabCard=} [properties] Properties to set
         */
        function GrabCard(properties) {
            this.opGroups = [];
            this.tingInfos = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GrabCard seatId.
         * @member {number} seatId
         * @memberof mahjong.GrabCard
         * @instance
         */
        GrabCard.prototype.seatId = 0;

        /**
         * GrabCard userId.
         * @member {number|Long} userId
         * @memberof mahjong.GrabCard
         * @instance
         */
        GrabCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GrabCard card.
         * @member {number} card
         * @memberof mahjong.GrabCard
         * @instance
         */
        GrabCard.prototype.card = 0;

        /**
         * GrabCard opGroups.
         * @member {Array.<mahjong_common.IOpGroup>} opGroups
         * @memberof mahjong.GrabCard
         * @instance
         */
        GrabCard.prototype.opGroups = $util.emptyArray;

        /**
         * GrabCard tingInfos.
         * @member {Array.<mahjong_common.ITingInfo>} tingInfos
         * @memberof mahjong.GrabCard
         * @instance
         */
        GrabCard.prototype.tingInfos = $util.emptyArray;

        /**
         * Creates a new GrabCard instance using the specified properties.
         * @function create
         * @memberof mahjong.GrabCard
         * @static
         * @param {mahjong.IGrabCard=} [properties] Properties to set
         * @returns {mahjong.GrabCard} GrabCard instance
         */
        GrabCard.create = function create(properties) {
            return new GrabCard(properties);
        };

        /**
         * Encodes the specified GrabCard message. Does not implicitly {@link mahjong.GrabCard.verify|verify} messages.
         * @function encode
         * @memberof mahjong.GrabCard
         * @static
         * @param {mahjong.IGrabCard} message GrabCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GrabCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.card);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.mahjong_common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.tingInfos != null && message.tingInfos.length)
                for (var i = 0; i < message.tingInfos.length; ++i)
                    $root.mahjong_common.TingInfo.encode(message.tingInfos[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GrabCard message, length delimited. Does not implicitly {@link mahjong.GrabCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.GrabCard
         * @static
         * @param {mahjong.IGrabCard} message GrabCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GrabCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GrabCard message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.GrabCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.GrabCard} GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GrabCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.GrabCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.card = reader.int32();
                    break;
                case 4:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.mahjong_common.OpGroup.decode(reader, reader.uint32()));
                    break;
                case 5:
                    if (!(message.tingInfos && message.tingInfos.length))
                        message.tingInfos = [];
                    message.tingInfos.push($root.mahjong_common.TingInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GrabCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.GrabCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.GrabCard} GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GrabCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GrabCard message.
         * @function verify
         * @memberof mahjong.GrabCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GrabCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.mahjong_common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.tingInfos != null && message.hasOwnProperty("tingInfos")) {
                if (!Array.isArray(message.tingInfos))
                    return "tingInfos: array expected";
                for (var i = 0; i < message.tingInfos.length; ++i) {
                    var error = $root.mahjong_common.TingInfo.verify(message.tingInfos[i]);
                    if (error)
                        return "tingInfos." + error;
                }
            }
            return null;
        };

        return GrabCard;
    })();

    mahjong.OutCard = (function() {

        /**
         * Properties of an OutCard.
         * @memberof mahjong
         * @interface IOutCard
         * @property {number|null} [seatId] OutCard seatId
         * @property {number|Long|null} [userId] OutCard userId
         * @property {number|null} [card] OutCard card
         * @property {Array.<mahjong_common.IOpGroup>|null} [opGroups] OutCard opGroups
         * @property {number|Long|null} [opCode] OutCard opCode
         * @property {Array.<number>|null} [opCards] OutCard opCards
         * @property {number|null} [tingEnable] OutCard tingEnable
         * @property {number|null} [outLaizi] OutCard outLaizi
         * @property {number|null} [hadLaizi] OutCard hadLaizi
         */

        /**
         * Constructs a new OutCard.
         * @memberof mahjong
         * @classdesc Represents an OutCard.
         * @implements IOutCard
         * @constructor
         * @param {mahjong.IOutCard=} [properties] Properties to set
         */
        function OutCard(properties) {
            this.opGroups = [];
            this.opCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OutCard seatId.
         * @member {number} seatId
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.seatId = 0;

        /**
         * OutCard userId.
         * @member {number|Long} userId
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OutCard card.
         * @member {number} card
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.card = 0;

        /**
         * OutCard opGroups.
         * @member {Array.<mahjong_common.IOpGroup>} opGroups
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.opGroups = $util.emptyArray;

        /**
         * OutCard opCode.
         * @member {number|Long} opCode
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OutCard opCards.
         * @member {Array.<number>} opCards
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.opCards = $util.emptyArray;

        /**
         * OutCard tingEnable.
         * @member {number} tingEnable
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.tingEnable = 0;

        /**
         * OutCard outLaizi.
         * @member {number} outLaizi
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.outLaizi = 0;

        /**
         * OutCard hadLaizi.
         * @member {number} hadLaizi
         * @memberof mahjong.OutCard
         * @instance
         */
        OutCard.prototype.hadLaizi = 0;

        /**
         * Creates a new OutCard instance using the specified properties.
         * @function create
         * @memberof mahjong.OutCard
         * @static
         * @param {mahjong.IOutCard=} [properties] Properties to set
         * @returns {mahjong.OutCard} OutCard instance
         */
        OutCard.create = function create(properties) {
            return new OutCard(properties);
        };

        /**
         * Encodes the specified OutCard message. Does not implicitly {@link mahjong.OutCard.verify|verify} messages.
         * @function encode
         * @memberof mahjong.OutCard
         * @static
         * @param {mahjong.IOutCard} message OutCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OutCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.card);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.mahjong_common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.opCode);
            if (message.opCards != null && message.opCards.length)
                for (var i = 0; i < message.opCards.length; ++i)
                    writer.uint32(/* id 6, wireType 0 =*/48).int32(message.opCards[i]);
            if (message.tingEnable != null && message.hasOwnProperty("tingEnable"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.tingEnable);
            if (message.outLaizi != null && message.hasOwnProperty("outLaizi"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.outLaizi);
            if (message.hadLaizi != null && message.hasOwnProperty("hadLaizi"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.hadLaizi);
            return writer;
        };

        /**
         * Encodes the specified OutCard message, length delimited. Does not implicitly {@link mahjong.OutCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.OutCard
         * @static
         * @param {mahjong.IOutCard} message OutCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OutCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OutCard message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.OutCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.OutCard} OutCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OutCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.OutCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.card = reader.int32();
                    break;
                case 4:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.mahjong_common.OpGroup.decode(reader, reader.uint32()));
                    break;
                case 5:
                    message.opCode = reader.int64();
                    break;
                case 6:
                    if (!(message.opCards && message.opCards.length))
                        message.opCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.opCards.push(reader.int32());
                    } else
                        message.opCards.push(reader.int32());
                    break;
                case 7:
                    message.tingEnable = reader.int32();
                    break;
                case 8:
                    message.outLaizi = reader.int32();
                    break;
                case 9:
                    message.hadLaizi = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OutCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.OutCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.OutCard} OutCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OutCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OutCard message.
         * @function verify
         * @memberof mahjong.OutCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OutCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.mahjong_common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                if (!$util.isInteger(message.opCode) && !(message.opCode && $util.isInteger(message.opCode.low) && $util.isInteger(message.opCode.high)))
                    return "opCode: integer|Long expected";
            if (message.opCards != null && message.hasOwnProperty("opCards")) {
                if (!Array.isArray(message.opCards))
                    return "opCards: array expected";
                for (var i = 0; i < message.opCards.length; ++i)
                    if (!$util.isInteger(message.opCards[i]))
                        return "opCards: integer[] expected";
            }
            if (message.tingEnable != null && message.hasOwnProperty("tingEnable"))
                if (!$util.isInteger(message.tingEnable))
                    return "tingEnable: integer expected";
            if (message.outLaizi != null && message.hasOwnProperty("outLaizi"))
                if (!$util.isInteger(message.outLaizi))
                    return "outLaizi: integer expected";
            if (message.hadLaizi != null && message.hasOwnProperty("hadLaizi"))
                if (!$util.isInteger(message.hadLaizi))
                    return "hadLaizi: integer expected";
            return null;
        };

        return OutCard;
    })();

    mahjong.Operation = (function() {

        /**
         * Properties of an Operation.
         * @memberof mahjong
         * @interface IOperation
         * @property {number|null} [seatId] Operation seatId
         * @property {number|Long|null} [userId] Operation userId
         * @property {number|Long|null} [opCode] Operation opCode
         * @property {number|null} [opCard] Operation opCard
         * @property {Array.<number>|null} [opCards] Operation opCards
         * @property {number|null} [cardSeatId] Operation cardSeatId
         * @property {number|Long|null} [cardUserId] Operation cardUserId
         * @property {Array.<mahjong_common.IOpGroup>|null} [opGroups] Operation opGroups
         * @property {Array.<mahjong_common.ITingInfo>|null} [tingInfos] Operation tingInfos
         * @property {Array.<number>|null} [seatIdList] Operation seatIdList
         * @property {Array.<mahjong_common.ISettleInfo>|null} [settleInfo] Operation settleInfo
         * @property {number|Long|null} [cardUserOpCode] Operation cardUserOpCode
         * @property {Array.<number>|null} [cardUserOpCards] Operation cardUserOpCards
         */

        /**
         * Constructs a new Operation.
         * @memberof mahjong
         * @classdesc Represents an Operation.
         * @implements IOperation
         * @constructor
         * @param {mahjong.IOperation=} [properties] Properties to set
         */
        function Operation(properties) {
            this.opCards = [];
            this.opGroups = [];
            this.tingInfos = [];
            this.seatIdList = [];
            this.settleInfo = [];
            this.cardUserOpCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Operation seatId.
         * @member {number} seatId
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.seatId = 0;

        /**
         * Operation userId.
         * @member {number|Long} userId
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Operation opCode.
         * @member {number|Long} opCode
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Operation opCard.
         * @member {number} opCard
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.opCard = 0;

        /**
         * Operation opCards.
         * @member {Array.<number>} opCards
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.opCards = $util.emptyArray;

        /**
         * Operation cardSeatId.
         * @member {number} cardSeatId
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.cardSeatId = 0;

        /**
         * Operation cardUserId.
         * @member {number|Long} cardUserId
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.cardUserId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Operation opGroups.
         * @member {Array.<mahjong_common.IOpGroup>} opGroups
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.opGroups = $util.emptyArray;

        /**
         * Operation tingInfos.
         * @member {Array.<mahjong_common.ITingInfo>} tingInfos
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.tingInfos = $util.emptyArray;

        /**
         * Operation seatIdList.
         * @member {Array.<number>} seatIdList
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.seatIdList = $util.emptyArray;

        /**
         * Operation settleInfo.
         * @member {Array.<mahjong_common.ISettleInfo>} settleInfo
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.settleInfo = $util.emptyArray;

        /**
         * Operation cardUserOpCode.
         * @member {number|Long} cardUserOpCode
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.cardUserOpCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Operation cardUserOpCards.
         * @member {Array.<number>} cardUserOpCards
         * @memberof mahjong.Operation
         * @instance
         */
        Operation.prototype.cardUserOpCards = $util.emptyArray;

        /**
         * Creates a new Operation instance using the specified properties.
         * @function create
         * @memberof mahjong.Operation
         * @static
         * @param {mahjong.IOperation=} [properties] Properties to set
         * @returns {mahjong.Operation} Operation instance
         */
        Operation.create = function create(properties) {
            return new Operation(properties);
        };

        /**
         * Encodes the specified Operation message. Does not implicitly {@link mahjong.Operation.verify|verify} messages.
         * @function encode
         * @memberof mahjong.Operation
         * @static
         * @param {mahjong.IOperation} message Operation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Operation.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.opCode);
            if (message.opCard != null && message.hasOwnProperty("opCard"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.opCard);
            if (message.opCards != null && message.opCards.length)
                for (var i = 0; i < message.opCards.length; ++i)
                    writer.uint32(/* id 5, wireType 0 =*/40).int32(message.opCards[i]);
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.cardSeatId);
            if (message.cardUserId != null && message.hasOwnProperty("cardUserId"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.cardUserId);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.mahjong_common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.tingInfos != null && message.tingInfos.length)
                for (var i = 0; i < message.tingInfos.length; ++i)
                    $root.mahjong_common.TingInfo.encode(message.tingInfos[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            if (message.seatIdList != null && message.seatIdList.length)
                for (var i = 0; i < message.seatIdList.length; ++i)
                    writer.uint32(/* id 10, wireType 0 =*/80).int32(message.seatIdList[i]);
            if (message.settleInfo != null && message.settleInfo.length)
                for (var i = 0; i < message.settleInfo.length; ++i)
                    $root.mahjong_common.SettleInfo.encode(message.settleInfo[i], writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.cardUserOpCode != null && message.hasOwnProperty("cardUserOpCode"))
                writer.uint32(/* id 12, wireType 0 =*/96).int64(message.cardUserOpCode);
            if (message.cardUserOpCards != null && message.cardUserOpCards.length)
                for (var i = 0; i < message.cardUserOpCards.length; ++i)
                    writer.uint32(/* id 13, wireType 0 =*/104).int32(message.cardUserOpCards[i]);
            return writer;
        };

        /**
         * Encodes the specified Operation message, length delimited. Does not implicitly {@link mahjong.Operation.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.Operation
         * @static
         * @param {mahjong.IOperation} message Operation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Operation.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an Operation message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.Operation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.Operation} Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Operation.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.Operation();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.opCode = reader.int64();
                    break;
                case 4:
                    message.opCard = reader.int32();
                    break;
                case 5:
                    if (!(message.opCards && message.opCards.length))
                        message.opCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.opCards.push(reader.int32());
                    } else
                        message.opCards.push(reader.int32());
                    break;
                case 6:
                    message.cardSeatId = reader.int32();
                    break;
                case 7:
                    message.cardUserId = reader.int64();
                    break;
                case 8:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.mahjong_common.OpGroup.decode(reader, reader.uint32()));
                    break;
                case 9:
                    if (!(message.tingInfos && message.tingInfos.length))
                        message.tingInfos = [];
                    message.tingInfos.push($root.mahjong_common.TingInfo.decode(reader, reader.uint32()));
                    break;
                case 10:
                    if (!(message.seatIdList && message.seatIdList.length))
                        message.seatIdList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.seatIdList.push(reader.int32());
                    } else
                        message.seatIdList.push(reader.int32());
                    break;
                case 11:
                    if (!(message.settleInfo && message.settleInfo.length))
                        message.settleInfo = [];
                    message.settleInfo.push($root.mahjong_common.SettleInfo.decode(reader, reader.uint32()));
                    break;
                case 12:
                    message.cardUserOpCode = reader.int64();
                    break;
                case 13:
                    if (!(message.cardUserOpCards && message.cardUserOpCards.length))
                        message.cardUserOpCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardUserOpCards.push(reader.int32());
                    } else
                        message.cardUserOpCards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an Operation message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.Operation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.Operation} Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Operation.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Operation message.
         * @function verify
         * @memberof mahjong.Operation
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Operation.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                if (!$util.isInteger(message.opCode) && !(message.opCode && $util.isInteger(message.opCode.low) && $util.isInteger(message.opCode.high)))
                    return "opCode: integer|Long expected";
            if (message.opCard != null && message.hasOwnProperty("opCard"))
                if (!$util.isInteger(message.opCard))
                    return "opCard: integer expected";
            if (message.opCards != null && message.hasOwnProperty("opCards")) {
                if (!Array.isArray(message.opCards))
                    return "opCards: array expected";
                for (var i = 0; i < message.opCards.length; ++i)
                    if (!$util.isInteger(message.opCards[i]))
                        return "opCards: integer[] expected";
            }
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                if (!$util.isInteger(message.cardSeatId))
                    return "cardSeatId: integer expected";
            if (message.cardUserId != null && message.hasOwnProperty("cardUserId"))
                if (!$util.isInteger(message.cardUserId) && !(message.cardUserId && $util.isInteger(message.cardUserId.low) && $util.isInteger(message.cardUserId.high)))
                    return "cardUserId: integer|Long expected";
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.mahjong_common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.tingInfos != null && message.hasOwnProperty("tingInfos")) {
                if (!Array.isArray(message.tingInfos))
                    return "tingInfos: array expected";
                for (var i = 0; i < message.tingInfos.length; ++i) {
                    var error = $root.mahjong_common.TingInfo.verify(message.tingInfos[i]);
                    if (error)
                        return "tingInfos." + error;
                }
            }
            if (message.seatIdList != null && message.hasOwnProperty("seatIdList")) {
                if (!Array.isArray(message.seatIdList))
                    return "seatIdList: array expected";
                for (var i = 0; i < message.seatIdList.length; ++i)
                    if (!$util.isInteger(message.seatIdList[i]))
                        return "seatIdList: integer[] expected";
            }
            if (message.settleInfo != null && message.hasOwnProperty("settleInfo")) {
                if (!Array.isArray(message.settleInfo))
                    return "settleInfo: array expected";
                for (var i = 0; i < message.settleInfo.length; ++i) {
                    var error = $root.mahjong_common.SettleInfo.verify(message.settleInfo[i]);
                    if (error)
                        return "settleInfo." + error;
                }
            }
            if (message.cardUserOpCode != null && message.hasOwnProperty("cardUserOpCode"))
                if (!$util.isInteger(message.cardUserOpCode) && !(message.cardUserOpCode && $util.isInteger(message.cardUserOpCode.low) && $util.isInteger(message.cardUserOpCode.high)))
                    return "cardUserOpCode: integer|Long expected";
            if (message.cardUserOpCards != null && message.hasOwnProperty("cardUserOpCards")) {
                if (!Array.isArray(message.cardUserOpCards))
                    return "cardUserOpCards: array expected";
                for (var i = 0; i < message.cardUserOpCards.length; ++i)
                    if (!$util.isInteger(message.cardUserOpCards[i]))
                        return "cardUserOpCards: integer[] expected";
            }
            return null;
        };

        return Operation;
    })();

    mahjong.SettleRecordData = (function() {

        /**
         * Properties of a SettleRecordData.
         * @memberof mahjong
         * @interface ISettleRecordData
         * @property {number|null} [huType] SettleRecordData huType
         * @property {number|null} [huCard] SettleRecordData huCard
         * @property {Array.<number>|null} [losers] SettleRecordData losers
         * @property {number|null} [paoSeatId] SettleRecordData paoSeatId
         * @property {Array.<number>|null} [winners] SettleRecordData winners
         */

        /**
         * Constructs a new SettleRecordData.
         * @memberof mahjong
         * @classdesc Represents a SettleRecordData.
         * @implements ISettleRecordData
         * @constructor
         * @param {mahjong.ISettleRecordData=} [properties] Properties to set
         */
        function SettleRecordData(properties) {
            this.losers = [];
            this.winners = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleRecordData huType.
         * @member {number} huType
         * @memberof mahjong.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.huType = 0;

        /**
         * SettleRecordData huCard.
         * @member {number} huCard
         * @memberof mahjong.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.huCard = 0;

        /**
         * SettleRecordData losers.
         * @member {Array.<number>} losers
         * @memberof mahjong.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.losers = $util.emptyArray;

        /**
         * SettleRecordData paoSeatId.
         * @member {number} paoSeatId
         * @memberof mahjong.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.paoSeatId = 0;

        /**
         * SettleRecordData winners.
         * @member {Array.<number>} winners
         * @memberof mahjong.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.winners = $util.emptyArray;

        /**
         * Creates a new SettleRecordData instance using the specified properties.
         * @function create
         * @memberof mahjong.SettleRecordData
         * @static
         * @param {mahjong.ISettleRecordData=} [properties] Properties to set
         * @returns {mahjong.SettleRecordData} SettleRecordData instance
         */
        SettleRecordData.create = function create(properties) {
            return new SettleRecordData(properties);
        };

        /**
         * Encodes the specified SettleRecordData message. Does not implicitly {@link mahjong.SettleRecordData.verify|verify} messages.
         * @function encode
         * @memberof mahjong.SettleRecordData
         * @static
         * @param {mahjong.ISettleRecordData} message SettleRecordData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleRecordData.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.huType != null && message.hasOwnProperty("huType"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.huType);
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.huCard);
            if (message.losers != null && message.losers.length)
                for (var i = 0; i < message.losers.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.losers[i]);
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.paoSeatId);
            if (message.winners != null && message.winners.length)
                for (var i = 0; i < message.winners.length; ++i)
                    writer.uint32(/* id 5, wireType 0 =*/40).int32(message.winners[i]);
            return writer;
        };

        /**
         * Encodes the specified SettleRecordData message, length delimited. Does not implicitly {@link mahjong.SettleRecordData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.SettleRecordData
         * @static
         * @param {mahjong.ISettleRecordData} message SettleRecordData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleRecordData.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.SettleRecordData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.SettleRecordData} SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleRecordData.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.SettleRecordData();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.huType = reader.int32();
                    break;
                case 2:
                    message.huCard = reader.int32();
                    break;
                case 3:
                    if (!(message.losers && message.losers.length))
                        message.losers = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.losers.push(reader.int32());
                    } else
                        message.losers.push(reader.int32());
                    break;
                case 4:
                    message.paoSeatId = reader.int32();
                    break;
                case 5:
                    if (!(message.winners && message.winners.length))
                        message.winners = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.winners.push(reader.int32());
                    } else
                        message.winners.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.SettleRecordData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.SettleRecordData} SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleRecordData.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleRecordData message.
         * @function verify
         * @memberof mahjong.SettleRecordData
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleRecordData.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.huType != null && message.hasOwnProperty("huType"))
                if (!$util.isInteger(message.huType))
                    return "huType: integer expected";
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                if (!$util.isInteger(message.huCard))
                    return "huCard: integer expected";
            if (message.losers != null && message.hasOwnProperty("losers")) {
                if (!Array.isArray(message.losers))
                    return "losers: array expected";
                for (var i = 0; i < message.losers.length; ++i)
                    if (!$util.isInteger(message.losers[i]))
                        return "losers: integer[] expected";
            }
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                if (!$util.isInteger(message.paoSeatId))
                    return "paoSeatId: integer expected";
            if (message.winners != null && message.hasOwnProperty("winners")) {
                if (!Array.isArray(message.winners))
                    return "winners: array expected";
                for (var i = 0; i < message.winners.length; ++i)
                    if (!$util.isInteger(message.winners[i]))
                        return "winners: integer[] expected";
            }
            return null;
        };

        return SettleRecordData;
    })();

    mahjong.Settle = (function() {

        /**
         * Properties of a Settle.
         * @memberof mahjong
         * @interface ISettle
         * @property {Array.<mahjong_common.IOnceSettleMoney>|null} [settleMoney] Settle settleMoney
         * @property {number|null} [opCode] Settle opCode
         */

        /**
         * Constructs a new Settle.
         * @memberof mahjong
         * @classdesc Represents a Settle.
         * @implements ISettle
         * @constructor
         * @param {mahjong.ISettle=} [properties] Properties to set
         */
        function Settle(properties) {
            this.settleMoney = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Settle settleMoney.
         * @member {Array.<mahjong_common.IOnceSettleMoney>} settleMoney
         * @memberof mahjong.Settle
         * @instance
         */
        Settle.prototype.settleMoney = $util.emptyArray;

        /**
         * Settle opCode.
         * @member {number} opCode
         * @memberof mahjong.Settle
         * @instance
         */
        Settle.prototype.opCode = 0;

        /**
         * Creates a new Settle instance using the specified properties.
         * @function create
         * @memberof mahjong.Settle
         * @static
         * @param {mahjong.ISettle=} [properties] Properties to set
         * @returns {mahjong.Settle} Settle instance
         */
        Settle.create = function create(properties) {
            return new Settle(properties);
        };

        /**
         * Encodes the specified Settle message. Does not implicitly {@link mahjong.Settle.verify|verify} messages.
         * @function encode
         * @memberof mahjong.Settle
         * @static
         * @param {mahjong.ISettle} message Settle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Settle.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.settleMoney != null && message.settleMoney.length)
                for (var i = 0; i < message.settleMoney.length; ++i)
                    $root.mahjong_common.OnceSettleMoney.encode(message.settleMoney[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.opCode);
            return writer;
        };

        /**
         * Encodes the specified Settle message, length delimited. Does not implicitly {@link mahjong.Settle.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.Settle
         * @static
         * @param {mahjong.ISettle} message Settle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Settle.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Settle message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.Settle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.Settle} Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Settle.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.Settle();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.settleMoney && message.settleMoney.length))
                        message.settleMoney = [];
                    message.settleMoney.push($root.mahjong_common.OnceSettleMoney.decode(reader, reader.uint32()));
                    break;
                case 2:
                    message.opCode = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Settle message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.Settle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.Settle} Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Settle.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Settle message.
         * @function verify
         * @memberof mahjong.Settle
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Settle.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.settleMoney != null && message.hasOwnProperty("settleMoney")) {
                if (!Array.isArray(message.settleMoney))
                    return "settleMoney: array expected";
                for (var i = 0; i < message.settleMoney.length; ++i) {
                    var error = $root.mahjong_common.OnceSettleMoney.verify(message.settleMoney[i]);
                    if (error)
                        return "settleMoney." + error;
                }
            }
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                if (!$util.isInteger(message.opCode))
                    return "opCode: integer expected";
            return null;
        };

        return Settle;
    })();

    mahjong.GameOver = (function() {

        /**
         * Properties of a GameOver.
         * @memberof mahjong
         * @interface IGameOver
         * @property {Array.<mahjong_common.IPlayerInfo>|null} [players] GameOver players
         * @property {number|null} [endType] GameOver endType
         * @property {number|null} [paoSeatId] GameOver paoSeatId
         * @property {Array.<mahjong.ISettle>|null} [allSettles] GameOver allSettles
         */

        /**
         * Constructs a new GameOver.
         * @memberof mahjong
         * @classdesc Represents a GameOver.
         * @implements IGameOver
         * @constructor
         * @param {mahjong.IGameOver=} [properties] Properties to set
         */
        function GameOver(properties) {
            this.players = [];
            this.allSettles = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GameOver players.
         * @member {Array.<mahjong_common.IPlayerInfo>} players
         * @memberof mahjong.GameOver
         * @instance
         */
        GameOver.prototype.players = $util.emptyArray;

        /**
         * GameOver endType.
         * @member {number} endType
         * @memberof mahjong.GameOver
         * @instance
         */
        GameOver.prototype.endType = 0;

        /**
         * GameOver paoSeatId.
         * @member {number} paoSeatId
         * @memberof mahjong.GameOver
         * @instance
         */
        GameOver.prototype.paoSeatId = 0;

        /**
         * GameOver allSettles.
         * @member {Array.<mahjong.ISettle>} allSettles
         * @memberof mahjong.GameOver
         * @instance
         */
        GameOver.prototype.allSettles = $util.emptyArray;

        /**
         * Creates a new GameOver instance using the specified properties.
         * @function create
         * @memberof mahjong.GameOver
         * @static
         * @param {mahjong.IGameOver=} [properties] Properties to set
         * @returns {mahjong.GameOver} GameOver instance
         */
        GameOver.create = function create(properties) {
            return new GameOver(properties);
        };

        /**
         * Encodes the specified GameOver message. Does not implicitly {@link mahjong.GameOver.verify|verify} messages.
         * @function encode
         * @memberof mahjong.GameOver
         * @static
         * @param {mahjong.IGameOver} message GameOver message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameOver.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.players != null && message.players.length)
                for (var i = 0; i < message.players.length; ++i)
                    $root.mahjong_common.PlayerInfo.encode(message.players[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.endType != null && message.hasOwnProperty("endType"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.endType);
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.paoSeatId);
            if (message.allSettles != null && message.allSettles.length)
                for (var i = 0; i < message.allSettles.length; ++i)
                    $root.mahjong.Settle.encode(message.allSettles[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GameOver message, length delimited. Does not implicitly {@link mahjong.GameOver.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.GameOver
         * @static
         * @param {mahjong.IGameOver} message GameOver message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameOver.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GameOver message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.GameOver
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.GameOver} GameOver
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameOver.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.GameOver();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.players && message.players.length))
                        message.players = [];
                    message.players.push($root.mahjong_common.PlayerInfo.decode(reader, reader.uint32()));
                    break;
                case 2:
                    message.endType = reader.int32();
                    break;
                case 3:
                    message.paoSeatId = reader.int32();
                    break;
                case 4:
                    if (!(message.allSettles && message.allSettles.length))
                        message.allSettles = [];
                    message.allSettles.push($root.mahjong.Settle.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GameOver message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.GameOver
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.GameOver} GameOver
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameOver.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GameOver message.
         * @function verify
         * @memberof mahjong.GameOver
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GameOver.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.players != null && message.hasOwnProperty("players")) {
                if (!Array.isArray(message.players))
                    return "players: array expected";
                for (var i = 0; i < message.players.length; ++i) {
                    var error = $root.mahjong_common.PlayerInfo.verify(message.players[i]);
                    if (error)
                        return "players." + error;
                }
            }
            if (message.endType != null && message.hasOwnProperty("endType"))
                if (!$util.isInteger(message.endType))
                    return "endType: integer expected";
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                if (!$util.isInteger(message.paoSeatId))
                    return "paoSeatId: integer expected";
            if (message.allSettles != null && message.hasOwnProperty("allSettles")) {
                if (!Array.isArray(message.allSettles))
                    return "allSettles: array expected";
                for (var i = 0; i < message.allSettles.length; ++i) {
                    var error = $root.mahjong.Settle.verify(message.allSettles[i]);
                    if (error)
                        return "allSettles." + error;
                }
            }
            return null;
        };

        return GameOver;
    })();

    mahjong.UserReconnect = (function() {

        /**
         * Properties of a UserReconnect.
         * @memberof mahjong
         * @interface IUserReconnect
         * @property {mahjong_common.IRoomInfo|null} [roomInfo] UserReconnect roomInfo
         * @property {Array.<mahjong_common.IPlayerInfo>|null} [players] UserReconnect players
         * @property {number|null} [timePass] UserReconnect timePass
         * @property {number|null} [feedBack] UserReconnect feedBack
         * @property {Array.<mahjong_common.IOpGroup>|null} [opGroups] UserReconnect opGroups
         * @property {Array.<mahjong_common.ITingInfo>|null} [tingInfos] UserReconnect tingInfos
         * @property {number|null} [opCard] UserReconnect opCard
         * @property {number|null} [mySeatId] UserReconnect mySeatId
         * @property {Array.<number>|null} [seatIdList] UserReconnect seatIdList
         * @property {number|null} [currStatus] UserReconnect currStatus
         * @property {string|null} [extendInfo] UserReconnect extendInfo
         * @property {Array.<mahjong.ISettleRecordData>|null} [settleData] UserReconnect settleData
         * @property {string|null} [version] UserReconnect version
         * @property {number|null} [bloodOpen] UserReconnect bloodOpen
         * @property {number|null} [isZimoMode] UserReconnect isZimoMode
         * @property {number|null} [tingEnable] UserReconnect tingEnable
         * @property {number|null} [isWildCardMode] UserReconnect isWildCardMode
         * @property {number|null} [isPrivateRoom] UserReconnect isPrivateRoom
         * @property {string|null} [privateRoomParam] UserReconnect privateRoomParam
         * @property {number|null} [getOutCountdown] UserReconnect getOutCountdown
         * @property {number|null} [isBugMode] UserReconnect isBugMode
         */

        /**
         * Constructs a new UserReconnect.
         * @memberof mahjong
         * @classdesc Represents a UserReconnect.
         * @implements IUserReconnect
         * @constructor
         * @param {mahjong.IUserReconnect=} [properties] Properties to set
         */
        function UserReconnect(properties) {
            this.players = [];
            this.opGroups = [];
            this.tingInfos = [];
            this.seatIdList = [];
            this.settleData = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserReconnect roomInfo.
         * @member {mahjong_common.IRoomInfo|null|undefined} roomInfo
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.roomInfo = null;

        /**
         * UserReconnect players.
         * @member {Array.<mahjong_common.IPlayerInfo>} players
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.players = $util.emptyArray;

        /**
         * UserReconnect timePass.
         * @member {number} timePass
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.timePass = 0;

        /**
         * UserReconnect feedBack.
         * @member {number} feedBack
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.feedBack = 0;

        /**
         * UserReconnect opGroups.
         * @member {Array.<mahjong_common.IOpGroup>} opGroups
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.opGroups = $util.emptyArray;

        /**
         * UserReconnect tingInfos.
         * @member {Array.<mahjong_common.ITingInfo>} tingInfos
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.tingInfos = $util.emptyArray;

        /**
         * UserReconnect opCard.
         * @member {number} opCard
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.opCard = 0;

        /**
         * UserReconnect mySeatId.
         * @member {number} mySeatId
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.mySeatId = 0;

        /**
         * UserReconnect seatIdList.
         * @member {Array.<number>} seatIdList
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.seatIdList = $util.emptyArray;

        /**
         * UserReconnect currStatus.
         * @member {number} currStatus
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.currStatus = 0;

        /**
         * UserReconnect extendInfo.
         * @member {string} extendInfo
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.extendInfo = "";

        /**
         * UserReconnect settleData.
         * @member {Array.<mahjong.ISettleRecordData>} settleData
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.settleData = $util.emptyArray;

        /**
         * UserReconnect version.
         * @member {string} version
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.version = "";

        /**
         * UserReconnect bloodOpen.
         * @member {number} bloodOpen
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.bloodOpen = 0;

        /**
         * UserReconnect isZimoMode.
         * @member {number} isZimoMode
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.isZimoMode = 0;

        /**
         * UserReconnect tingEnable.
         * @member {number} tingEnable
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.tingEnable = 0;

        /**
         * UserReconnect isWildCardMode.
         * @member {number} isWildCardMode
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.isWildCardMode = 0;

        /**
         * UserReconnect isPrivateRoom.
         * @member {number} isPrivateRoom
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.isPrivateRoom = 0;

        /**
         * UserReconnect privateRoomParam.
         * @member {string} privateRoomParam
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.privateRoomParam = "";

        /**
         * UserReconnect getOutCountdown.
         * @member {number} getOutCountdown
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.getOutCountdown = 0;

        /**
         * UserReconnect isBugMode.
         * @member {number} isBugMode
         * @memberof mahjong.UserReconnect
         * @instance
         */
        UserReconnect.prototype.isBugMode = 0;

        /**
         * Creates a new UserReconnect instance using the specified properties.
         * @function create
         * @memberof mahjong.UserReconnect
         * @static
         * @param {mahjong.IUserReconnect=} [properties] Properties to set
         * @returns {mahjong.UserReconnect} UserReconnect instance
         */
        UserReconnect.create = function create(properties) {
            return new UserReconnect(properties);
        };

        /**
         * Encodes the specified UserReconnect message. Does not implicitly {@link mahjong.UserReconnect.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserReconnect
         * @static
         * @param {mahjong.IUserReconnect} message UserReconnect message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserReconnect.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomInfo != null && message.hasOwnProperty("roomInfo"))
                $root.mahjong_common.RoomInfo.encode(message.roomInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.players != null && message.players.length)
                for (var i = 0; i < message.players.length; ++i)
                    $root.mahjong_common.PlayerInfo.encode(message.players[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.timePass);
            if (message.feedBack != null && message.hasOwnProperty("feedBack"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.feedBack);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.mahjong_common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.tingInfos != null && message.tingInfos.length)
                for (var i = 0; i < message.tingInfos.length; ++i)
                    $root.mahjong_common.TingInfo.encode(message.tingInfos[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.opCard != null && message.hasOwnProperty("opCard"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.opCard);
            if (message.mySeatId != null && message.hasOwnProperty("mySeatId"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.mySeatId);
            if (message.seatIdList != null && message.seatIdList.length)
                for (var i = 0; i < message.seatIdList.length; ++i)
                    writer.uint32(/* id 9, wireType 0 =*/72).int32(message.seatIdList[i]);
            if (message.currStatus != null && message.hasOwnProperty("currStatus"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.currStatus);
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.extendInfo);
            if (message.settleData != null && message.settleData.length)
                for (var i = 0; i < message.settleData.length; ++i)
                    $root.mahjong.SettleRecordData.encode(message.settleData[i], writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.version != null && message.hasOwnProperty("version"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.version);
            if (message.bloodOpen != null && message.hasOwnProperty("bloodOpen"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.bloodOpen);
            if (message.isZimoMode != null && message.hasOwnProperty("isZimoMode"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.isZimoMode);
            if (message.tingEnable != null && message.hasOwnProperty("tingEnable"))
                writer.uint32(/* id 16, wireType 0 =*/128).int32(message.tingEnable);
            if (message.isWildCardMode != null && message.hasOwnProperty("isWildCardMode"))
                writer.uint32(/* id 17, wireType 0 =*/136).int32(message.isWildCardMode);
            if (message.isPrivateRoom != null && message.hasOwnProperty("isPrivateRoom"))
                writer.uint32(/* id 18, wireType 0 =*/144).int32(message.isPrivateRoom);
            if (message.privateRoomParam != null && message.hasOwnProperty("privateRoomParam"))
                writer.uint32(/* id 19, wireType 2 =*/154).string(message.privateRoomParam);
            if (message.getOutCountdown != null && message.hasOwnProperty("getOutCountdown"))
                writer.uint32(/* id 20, wireType 0 =*/160).int32(message.getOutCountdown);
            if (message.isBugMode != null && message.hasOwnProperty("isBugMode"))
                writer.uint32(/* id 21, wireType 0 =*/168).int32(message.isBugMode);
            return writer;
        };

        /**
         * Encodes the specified UserReconnect message, length delimited. Does not implicitly {@link mahjong.UserReconnect.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserReconnect
         * @static
         * @param {mahjong.IUserReconnect} message UserReconnect message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserReconnect.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserReconnect message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserReconnect
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserReconnect} UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserReconnect.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserReconnect();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomInfo = $root.mahjong_common.RoomInfo.decode(reader, reader.uint32());
                    break;
                case 2:
                    if (!(message.players && message.players.length))
                        message.players = [];
                    message.players.push($root.mahjong_common.PlayerInfo.decode(reader, reader.uint32()));
                    break;
                case 3:
                    message.timePass = reader.int32();
                    break;
                case 4:
                    message.feedBack = reader.int32();
                    break;
                case 5:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.mahjong_common.OpGroup.decode(reader, reader.uint32()));
                    break;
                case 6:
                    if (!(message.tingInfos && message.tingInfos.length))
                        message.tingInfos = [];
                    message.tingInfos.push($root.mahjong_common.TingInfo.decode(reader, reader.uint32()));
                    break;
                case 7:
                    message.opCard = reader.int32();
                    break;
                case 8:
                    message.mySeatId = reader.int32();
                    break;
                case 9:
                    if (!(message.seatIdList && message.seatIdList.length))
                        message.seatIdList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.seatIdList.push(reader.int32());
                    } else
                        message.seatIdList.push(reader.int32());
                    break;
                case 10:
                    message.currStatus = reader.int32();
                    break;
                case 11:
                    message.extendInfo = reader.string();
                    break;
                case 12:
                    if (!(message.settleData && message.settleData.length))
                        message.settleData = [];
                    message.settleData.push($root.mahjong.SettleRecordData.decode(reader, reader.uint32()));
                    break;
                case 13:
                    message.version = reader.string();
                    break;
                case 14:
                    message.bloodOpen = reader.int32();
                    break;
                case 15:
                    message.isZimoMode = reader.int32();
                    break;
                case 16:
                    message.tingEnable = reader.int32();
                    break;
                case 17:
                    message.isWildCardMode = reader.int32();
                    break;
                case 18:
                    message.isPrivateRoom = reader.int32();
                    break;
                case 19:
                    message.privateRoomParam = reader.string();
                    break;
                case 20:
                    message.getOutCountdown = reader.int32();
                    break;
                case 21:
                    message.isBugMode = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserReconnect message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserReconnect
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserReconnect} UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserReconnect.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserReconnect message.
         * @function verify
         * @memberof mahjong.UserReconnect
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserReconnect.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomInfo != null && message.hasOwnProperty("roomInfo")) {
                var error = $root.mahjong_common.RoomInfo.verify(message.roomInfo);
                if (error)
                    return "roomInfo." + error;
            }
            if (message.players != null && message.hasOwnProperty("players")) {
                if (!Array.isArray(message.players))
                    return "players: array expected";
                for (var i = 0; i < message.players.length; ++i) {
                    var error = $root.mahjong_common.PlayerInfo.verify(message.players[i]);
                    if (error)
                        return "players." + error;
                }
            }
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                if (!$util.isInteger(message.timePass))
                    return "timePass: integer expected";
            if (message.feedBack != null && message.hasOwnProperty("feedBack"))
                if (!$util.isInteger(message.feedBack))
                    return "feedBack: integer expected";
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.mahjong_common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.tingInfos != null && message.hasOwnProperty("tingInfos")) {
                if (!Array.isArray(message.tingInfos))
                    return "tingInfos: array expected";
                for (var i = 0; i < message.tingInfos.length; ++i) {
                    var error = $root.mahjong_common.TingInfo.verify(message.tingInfos[i]);
                    if (error)
                        return "tingInfos." + error;
                }
            }
            if (message.opCard != null && message.hasOwnProperty("opCard"))
                if (!$util.isInteger(message.opCard))
                    return "opCard: integer expected";
            if (message.mySeatId != null && message.hasOwnProperty("mySeatId"))
                if (!$util.isInteger(message.mySeatId))
                    return "mySeatId: integer expected";
            if (message.seatIdList != null && message.hasOwnProperty("seatIdList")) {
                if (!Array.isArray(message.seatIdList))
                    return "seatIdList: array expected";
                for (var i = 0; i < message.seatIdList.length; ++i)
                    if (!$util.isInteger(message.seatIdList[i]))
                        return "seatIdList: integer[] expected";
            }
            if (message.currStatus != null && message.hasOwnProperty("currStatus"))
                if (!$util.isInteger(message.currStatus))
                    return "currStatus: integer expected";
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            if (message.settleData != null && message.hasOwnProperty("settleData")) {
                if (!Array.isArray(message.settleData))
                    return "settleData: array expected";
                for (var i = 0; i < message.settleData.length; ++i) {
                    var error = $root.mahjong.SettleRecordData.verify(message.settleData[i]);
                    if (error)
                        return "settleData." + error;
                }
            }
            if (message.version != null && message.hasOwnProperty("version"))
                if (!$util.isString(message.version))
                    return "version: string expected";
            if (message.bloodOpen != null && message.hasOwnProperty("bloodOpen"))
                if (!$util.isInteger(message.bloodOpen))
                    return "bloodOpen: integer expected";
            if (message.isZimoMode != null && message.hasOwnProperty("isZimoMode"))
                if (!$util.isInteger(message.isZimoMode))
                    return "isZimoMode: integer expected";
            if (message.tingEnable != null && message.hasOwnProperty("tingEnable"))
                if (!$util.isInteger(message.tingEnable))
                    return "tingEnable: integer expected";
            if (message.isWildCardMode != null && message.hasOwnProperty("isWildCardMode"))
                if (!$util.isInteger(message.isWildCardMode))
                    return "isWildCardMode: integer expected";
            if (message.isPrivateRoom != null && message.hasOwnProperty("isPrivateRoom"))
                if (!$util.isInteger(message.isPrivateRoom))
                    return "isPrivateRoom: integer expected";
            if (message.privateRoomParam != null && message.hasOwnProperty("privateRoomParam"))
                if (!$util.isString(message.privateRoomParam))
                    return "privateRoomParam: string expected";
            if (message.getOutCountdown != null && message.hasOwnProperty("getOutCountdown"))
                if (!$util.isInteger(message.getOutCountdown))
                    return "getOutCountdown: integer expected";
            if (message.isBugMode != null && message.hasOwnProperty("isBugMode"))
                if (!$util.isInteger(message.isBugMode))
                    return "isBugMode: integer expected";
            return null;
        };

        return UserReconnect;
    })();

    mahjong.UserCancel = (function() {

        /**
         * Properties of a UserCancel.
         * @memberof mahjong
         * @interface IUserCancel
         * @property {number|Long|null} [code] UserCancel code
         */

        /**
         * Constructs a new UserCancel.
         * @memberof mahjong
         * @classdesc Represents a UserCancel.
         * @implements IUserCancel
         * @constructor
         * @param {mahjong.IUserCancel=} [properties] Properties to set
         */
        function UserCancel(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserCancel code.
         * @member {number|Long} code
         * @memberof mahjong.UserCancel
         * @instance
         */
        UserCancel.prototype.code = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new UserCancel instance using the specified properties.
         * @function create
         * @memberof mahjong.UserCancel
         * @static
         * @param {mahjong.IUserCancel=} [properties] Properties to set
         * @returns {mahjong.UserCancel} UserCancel instance
         */
        UserCancel.create = function create(properties) {
            return new UserCancel(properties);
        };

        /**
         * Encodes the specified UserCancel message. Does not implicitly {@link mahjong.UserCancel.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserCancel
         * @static
         * @param {mahjong.IUserCancel} message UserCancel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserCancel.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && message.hasOwnProperty("code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.code);
            return writer;
        };

        /**
         * Encodes the specified UserCancel message, length delimited. Does not implicitly {@link mahjong.UserCancel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserCancel
         * @static
         * @param {mahjong.IUserCancel} message UserCancel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserCancel.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserCancel message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserCancel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserCancel} UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserCancel.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserCancel();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.code = reader.int64();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserCancel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserCancel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserCancel} UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserCancel.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserCancel message.
         * @function verify
         * @memberof mahjong.UserCancel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserCancel.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                if (!$util.isInteger(message.code) && !(message.code && $util.isInteger(message.code.low) && $util.isInteger(message.code.high)))
                    return "code: integer|Long expected";
            return null;
        };

        return UserCancel;
    })();

    mahjong.PackageAck = (function() {

        /**
         * Properties of a PackageAck.
         * @memberof mahjong
         * @interface IPackageAck
         * @property {number|Long|null} [cmd] PackageAck cmd
         * @property {number|null} [result] PackageAck result
         * @property {string|null} [msg] PackageAck msg
         */

        /**
         * Constructs a new PackageAck.
         * @memberof mahjong
         * @classdesc Represents a PackageAck.
         * @implements IPackageAck
         * @constructor
         * @param {mahjong.IPackageAck=} [properties] Properties to set
         */
        function PackageAck(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PackageAck cmd.
         * @member {number|Long} cmd
         * @memberof mahjong.PackageAck
         * @instance
         */
        PackageAck.prototype.cmd = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PackageAck result.
         * @member {number} result
         * @memberof mahjong.PackageAck
         * @instance
         */
        PackageAck.prototype.result = 0;

        /**
         * PackageAck msg.
         * @member {string} msg
         * @memberof mahjong.PackageAck
         * @instance
         */
        PackageAck.prototype.msg = "";

        /**
         * Creates a new PackageAck instance using the specified properties.
         * @function create
         * @memberof mahjong.PackageAck
         * @static
         * @param {mahjong.IPackageAck=} [properties] Properties to set
         * @returns {mahjong.PackageAck} PackageAck instance
         */
        PackageAck.create = function create(properties) {
            return new PackageAck(properties);
        };

        /**
         * Encodes the specified PackageAck message. Does not implicitly {@link mahjong.PackageAck.verify|verify} messages.
         * @function encode
         * @memberof mahjong.PackageAck
         * @static
         * @param {mahjong.IPackageAck} message PackageAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageAck.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cmd != null && message.hasOwnProperty("cmd"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.cmd);
            if (message.result != null && message.hasOwnProperty("result"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.result);
            if (message.msg != null && message.hasOwnProperty("msg"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.msg);
            return writer;
        };

        /**
         * Encodes the specified PackageAck message, length delimited. Does not implicitly {@link mahjong.PackageAck.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.PackageAck
         * @static
         * @param {mahjong.IPackageAck} message PackageAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageAck.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PackageAck message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.PackageAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.PackageAck} PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageAck.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.PackageAck();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.cmd = reader.int64();
                    break;
                case 2:
                    message.result = reader.int32();
                    break;
                case 3:
                    message.msg = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PackageAck message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.PackageAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.PackageAck} PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageAck.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PackageAck message.
         * @function verify
         * @memberof mahjong.PackageAck
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PackageAck.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cmd != null && message.hasOwnProperty("cmd"))
                if (!$util.isInteger(message.cmd) && !(message.cmd && $util.isInteger(message.cmd.low) && $util.isInteger(message.cmd.high)))
                    return "cmd: integer|Long expected";
            if (message.result != null && message.hasOwnProperty("result"))
                if (!$util.isInteger(message.result))
                    return "result: integer expected";
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            return null;
        };

        return PackageAck;
    })();

    mahjong.UserWaitOperate = (function() {

        /**
         * Properties of a UserWaitOperate.
         * @memberof mahjong
         * @interface IUserWaitOperate
         * @property {number|null} [opCard] UserWaitOperate opCard
         */

        /**
         * Constructs a new UserWaitOperate.
         * @memberof mahjong
         * @classdesc Represents a UserWaitOperate.
         * @implements IUserWaitOperate
         * @constructor
         * @param {mahjong.IUserWaitOperate=} [properties] Properties to set
         */
        function UserWaitOperate(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserWaitOperate opCard.
         * @member {number} opCard
         * @memberof mahjong.UserWaitOperate
         * @instance
         */
        UserWaitOperate.prototype.opCard = 0;

        /**
         * Creates a new UserWaitOperate instance using the specified properties.
         * @function create
         * @memberof mahjong.UserWaitOperate
         * @static
         * @param {mahjong.IUserWaitOperate=} [properties] Properties to set
         * @returns {mahjong.UserWaitOperate} UserWaitOperate instance
         */
        UserWaitOperate.create = function create(properties) {
            return new UserWaitOperate(properties);
        };

        /**
         * Encodes the specified UserWaitOperate message. Does not implicitly {@link mahjong.UserWaitOperate.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserWaitOperate
         * @static
         * @param {mahjong.IUserWaitOperate} message UserWaitOperate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserWaitOperate.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.opCard != null && message.hasOwnProperty("opCard"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.opCard);
            return writer;
        };

        /**
         * Encodes the specified UserWaitOperate message, length delimited. Does not implicitly {@link mahjong.UserWaitOperate.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserWaitOperate
         * @static
         * @param {mahjong.IUserWaitOperate} message UserWaitOperate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserWaitOperate.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserWaitOperate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserWaitOperate} UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserWaitOperate.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserWaitOperate();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.opCard = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserWaitOperate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserWaitOperate} UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserWaitOperate.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserWaitOperate message.
         * @function verify
         * @memberof mahjong.UserWaitOperate
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserWaitOperate.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.opCard != null && message.hasOwnProperty("opCard"))
                if (!$util.isInteger(message.opCard))
                    return "opCard: integer expected";
            return null;
        };

        return UserWaitOperate;
    })();

    mahjong.SelectGangCard = (function() {

        /**
         * Properties of a SelectGangCard.
         * @memberof mahjong
         * @interface ISelectGangCard
         * @property {number|null} [seatId] SelectGangCard seatId
         * @property {number|Long|null} [userId] SelectGangCard userId
         * @property {number|null} [card] SelectGangCard card
         */

        /**
         * Constructs a new SelectGangCard.
         * @memberof mahjong
         * @classdesc Represents a SelectGangCard.
         * @implements ISelectGangCard
         * @constructor
         * @param {mahjong.ISelectGangCard=} [properties] Properties to set
         */
        function SelectGangCard(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SelectGangCard seatId.
         * @member {number} seatId
         * @memberof mahjong.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.seatId = 0;

        /**
         * SelectGangCard userId.
         * @member {number|Long} userId
         * @memberof mahjong.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SelectGangCard card.
         * @member {number} card
         * @memberof mahjong.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.card = 0;

        /**
         * Creates a new SelectGangCard instance using the specified properties.
         * @function create
         * @memberof mahjong.SelectGangCard
         * @static
         * @param {mahjong.ISelectGangCard=} [properties] Properties to set
         * @returns {mahjong.SelectGangCard} SelectGangCard instance
         */
        SelectGangCard.create = function create(properties) {
            return new SelectGangCard(properties);
        };

        /**
         * Encodes the specified SelectGangCard message. Does not implicitly {@link mahjong.SelectGangCard.verify|verify} messages.
         * @function encode
         * @memberof mahjong.SelectGangCard
         * @static
         * @param {mahjong.ISelectGangCard} message SelectGangCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SelectGangCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.card);
            return writer;
        };

        /**
         * Encodes the specified SelectGangCard message, length delimited. Does not implicitly {@link mahjong.SelectGangCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.SelectGangCard
         * @static
         * @param {mahjong.ISelectGangCard} message SelectGangCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SelectGangCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.SelectGangCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.SelectGangCard} SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SelectGangCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.SelectGangCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.card = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.SelectGangCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.SelectGangCard} SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SelectGangCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SelectGangCard message.
         * @function verify
         * @memberof mahjong.SelectGangCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SelectGangCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            return null;
        };

        return SelectGangCard;
    })();

    mahjong.GangCards = (function() {

        /**
         * Properties of a GangCards.
         * @memberof mahjong
         * @interface IGangCards
         * @property {Array.<number>|null} [cards] GangCards cards
         */

        /**
         * Constructs a new GangCards.
         * @memberof mahjong
         * @classdesc Represents a GangCards.
         * @implements IGangCards
         * @constructor
         * @param {mahjong.IGangCards=} [properties] Properties to set
         */
        function GangCards(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GangCards cards.
         * @member {Array.<number>} cards
         * @memberof mahjong.GangCards
         * @instance
         */
        GangCards.prototype.cards = $util.emptyArray;

        /**
         * Creates a new GangCards instance using the specified properties.
         * @function create
         * @memberof mahjong.GangCards
         * @static
         * @param {mahjong.IGangCards=} [properties] Properties to set
         * @returns {mahjong.GangCards} GangCards instance
         */
        GangCards.create = function create(properties) {
            return new GangCards(properties);
        };

        /**
         * Encodes the specified GangCards message. Does not implicitly {@link mahjong.GangCards.verify|verify} messages.
         * @function encode
         * @memberof mahjong.GangCards
         * @static
         * @param {mahjong.IGangCards} message GangCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GangCards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified GangCards message, length delimited. Does not implicitly {@link mahjong.GangCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.GangCards
         * @static
         * @param {mahjong.IGangCards} message GangCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GangCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GangCards message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.GangCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.GangCards} GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GangCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.GangCards();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GangCards message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.GangCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.GangCards} GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GangCards.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GangCards message.
         * @function verify
         * @memberof mahjong.GangCards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GangCards.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            return null;
        };

        return GangCards;
    })();

    mahjong.Gang = (function() {

        /**
         * Properties of a Gang.
         * @memberof mahjong
         * @interface IGang
         * @property {number|null} [seatId] Gang seatId
         * @property {number|Long|null} [userId] Gang userId
         * @property {number|Long|null} [opCode] Gang opCode
         * @property {number|null} [cardSeatId] Gang cardSeatId
         * @property {number|Long|null} [cardUserId] Gang cardUserId
         * @property {Array.<number|Long>|null} [gangMoney] Gang gangMoney
         */

        /**
         * Constructs a new Gang.
         * @memberof mahjong
         * @classdesc Represents a Gang.
         * @implements IGang
         * @constructor
         * @param {mahjong.IGang=} [properties] Properties to set
         */
        function Gang(properties) {
            this.gangMoney = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Gang seatId.
         * @member {number} seatId
         * @memberof mahjong.Gang
         * @instance
         */
        Gang.prototype.seatId = 0;

        /**
         * Gang userId.
         * @member {number|Long} userId
         * @memberof mahjong.Gang
         * @instance
         */
        Gang.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Gang opCode.
         * @member {number|Long} opCode
         * @memberof mahjong.Gang
         * @instance
         */
        Gang.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Gang cardSeatId.
         * @member {number} cardSeatId
         * @memberof mahjong.Gang
         * @instance
         */
        Gang.prototype.cardSeatId = 0;

        /**
         * Gang cardUserId.
         * @member {number|Long} cardUserId
         * @memberof mahjong.Gang
         * @instance
         */
        Gang.prototype.cardUserId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Gang gangMoney.
         * @member {Array.<number|Long>} gangMoney
         * @memberof mahjong.Gang
         * @instance
         */
        Gang.prototype.gangMoney = $util.emptyArray;

        /**
         * Creates a new Gang instance using the specified properties.
         * @function create
         * @memberof mahjong.Gang
         * @static
         * @param {mahjong.IGang=} [properties] Properties to set
         * @returns {mahjong.Gang} Gang instance
         */
        Gang.create = function create(properties) {
            return new Gang(properties);
        };

        /**
         * Encodes the specified Gang message. Does not implicitly {@link mahjong.Gang.verify|verify} messages.
         * @function encode
         * @memberof mahjong.Gang
         * @static
         * @param {mahjong.IGang} message Gang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Gang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.opCode);
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.cardSeatId);
            if (message.cardUserId != null && message.hasOwnProperty("cardUserId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.cardUserId);
            if (message.gangMoney != null && message.gangMoney.length)
                for (var i = 0; i < message.gangMoney.length; ++i)
                    writer.uint32(/* id 6, wireType 0 =*/48).int64(message.gangMoney[i]);
            return writer;
        };

        /**
         * Encodes the specified Gang message, length delimited. Does not implicitly {@link mahjong.Gang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.Gang
         * @static
         * @param {mahjong.IGang} message Gang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Gang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Gang message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.Gang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.Gang} Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Gang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.Gang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.opCode = reader.int64();
                    break;
                case 4:
                    message.cardSeatId = reader.int32();
                    break;
                case 5:
                    message.cardUserId = reader.int64();
                    break;
                case 6:
                    if (!(message.gangMoney && message.gangMoney.length))
                        message.gangMoney = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.gangMoney.push(reader.int64());
                    } else
                        message.gangMoney.push(reader.int64());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Gang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.Gang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.Gang} Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Gang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Gang message.
         * @function verify
         * @memberof mahjong.Gang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Gang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                if (!$util.isInteger(message.opCode) && !(message.opCode && $util.isInteger(message.opCode.low) && $util.isInteger(message.opCode.high)))
                    return "opCode: integer|Long expected";
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                if (!$util.isInteger(message.cardSeatId))
                    return "cardSeatId: integer expected";
            if (message.cardUserId != null && message.hasOwnProperty("cardUserId"))
                if (!$util.isInteger(message.cardUserId) && !(message.cardUserId && $util.isInteger(message.cardUserId.low) && $util.isInteger(message.cardUserId.high)))
                    return "cardUserId: integer|Long expected";
            if (message.gangMoney != null && message.hasOwnProperty("gangMoney")) {
                if (!Array.isArray(message.gangMoney))
                    return "gangMoney: array expected";
                for (var i = 0; i < message.gangMoney.length; ++i)
                    if (!$util.isInteger(message.gangMoney[i]) && !(message.gangMoney[i] && $util.isInteger(message.gangMoney[i].low) && $util.isInteger(message.gangMoney[i].high)))
                        return "gangMoney: integer|Long[] expected";
            }
            return null;
        };

        return Gang;
    })();

    mahjong.FenZhang = (function() {

        /**
         * Properties of a FenZhang.
         * @memberof mahjong
         * @interface IFenZhang
         * @property {number|null} [seatId] FenZhang seatId
         * @property {number|Long|null} [userId] FenZhang userId
         * @property {Array.<number>|null} [cards] FenZhang cards
         * @property {Array.<mahjong_common.IOpGroup>|null} [opGroups] FenZhang opGroups
         */

        /**
         * Constructs a new FenZhang.
         * @memberof mahjong
         * @classdesc Represents a FenZhang.
         * @implements IFenZhang
         * @constructor
         * @param {mahjong.IFenZhang=} [properties] Properties to set
         */
        function FenZhang(properties) {
            this.cards = [];
            this.opGroups = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FenZhang seatId.
         * @member {number} seatId
         * @memberof mahjong.FenZhang
         * @instance
         */
        FenZhang.prototype.seatId = 0;

        /**
         * FenZhang userId.
         * @member {number|Long} userId
         * @memberof mahjong.FenZhang
         * @instance
         */
        FenZhang.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FenZhang cards.
         * @member {Array.<number>} cards
         * @memberof mahjong.FenZhang
         * @instance
         */
        FenZhang.prototype.cards = $util.emptyArray;

        /**
         * FenZhang opGroups.
         * @member {Array.<mahjong_common.IOpGroup>} opGroups
         * @memberof mahjong.FenZhang
         * @instance
         */
        FenZhang.prototype.opGroups = $util.emptyArray;

        /**
         * Creates a new FenZhang instance using the specified properties.
         * @function create
         * @memberof mahjong.FenZhang
         * @static
         * @param {mahjong.IFenZhang=} [properties] Properties to set
         * @returns {mahjong.FenZhang} FenZhang instance
         */
        FenZhang.create = function create(properties) {
            return new FenZhang(properties);
        };

        /**
         * Encodes the specified FenZhang message. Does not implicitly {@link mahjong.FenZhang.verify|verify} messages.
         * @function encode
         * @memberof mahjong.FenZhang
         * @static
         * @param {mahjong.IFenZhang} message FenZhang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FenZhang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.cards[i]);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.mahjong_common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FenZhang message, length delimited. Does not implicitly {@link mahjong.FenZhang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.FenZhang
         * @static
         * @param {mahjong.IFenZhang} message FenZhang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FenZhang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FenZhang message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.FenZhang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.FenZhang} FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FenZhang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.FenZhang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                case 4:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.mahjong_common.OpGroup.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FenZhang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.FenZhang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.FenZhang} FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FenZhang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FenZhang message.
         * @function verify
         * @memberof mahjong.FenZhang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FenZhang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.mahjong_common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            return null;
        };

        return FenZhang;
    })();

    mahjong.UserPaoQian = (function() {

        /**
         * Properties of a UserPaoQian.
         * @memberof mahjong
         * @interface IUserPaoQian
         * @property {number|null} [seatId] UserPaoQian seatId
         * @property {number|Long|null} [userId] UserPaoQian userId
         * @property {number|null} [option] UserPaoQian option
         */

        /**
         * Constructs a new UserPaoQian.
         * @memberof mahjong
         * @classdesc Represents a UserPaoQian.
         * @implements IUserPaoQian
         * @constructor
         * @param {mahjong.IUserPaoQian=} [properties] Properties to set
         */
        function UserPaoQian(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserPaoQian seatId.
         * @member {number} seatId
         * @memberof mahjong.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.seatId = 0;

        /**
         * UserPaoQian userId.
         * @member {number|Long} userId
         * @memberof mahjong.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserPaoQian option.
         * @member {number} option
         * @memberof mahjong.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.option = 0;

        /**
         * Creates a new UserPaoQian instance using the specified properties.
         * @function create
         * @memberof mahjong.UserPaoQian
         * @static
         * @param {mahjong.IUserPaoQian=} [properties] Properties to set
         * @returns {mahjong.UserPaoQian} UserPaoQian instance
         */
        UserPaoQian.create = function create(properties) {
            return new UserPaoQian(properties);
        };

        /**
         * Encodes the specified UserPaoQian message. Does not implicitly {@link mahjong.UserPaoQian.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserPaoQian
         * @static
         * @param {mahjong.IUserPaoQian} message UserPaoQian message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserPaoQian.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.option != null && message.hasOwnProperty("option"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.option);
            return writer;
        };

        /**
         * Encodes the specified UserPaoQian message, length delimited. Does not implicitly {@link mahjong.UserPaoQian.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserPaoQian
         * @static
         * @param {mahjong.IUserPaoQian} message UserPaoQian message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserPaoQian.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserPaoQian
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserPaoQian} UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserPaoQian.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserPaoQian();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.option = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserPaoQian
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserPaoQian} UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserPaoQian.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserPaoQian message.
         * @function verify
         * @memberof mahjong.UserPaoQian
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserPaoQian.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.option != null && message.hasOwnProperty("option"))
                if (!$util.isInteger(message.option))
                    return "option: integer expected";
            return null;
        };

        return UserPaoQian;
    })();

    mahjong.PaoQianOption = (function() {

        /**
         * Properties of a PaoQianOption.
         * @memberof mahjong
         * @interface IPaoQianOption
         * @property {Array.<number>|null} [options] PaoQianOption options
         * @property {Array.<number>|null} [limit] PaoQianOption limit
         */

        /**
         * Constructs a new PaoQianOption.
         * @memberof mahjong
         * @classdesc Represents a PaoQianOption.
         * @implements IPaoQianOption
         * @constructor
         * @param {mahjong.IPaoQianOption=} [properties] Properties to set
         */
        function PaoQianOption(properties) {
            this.options = [];
            this.limit = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PaoQianOption options.
         * @member {Array.<number>} options
         * @memberof mahjong.PaoQianOption
         * @instance
         */
        PaoQianOption.prototype.options = $util.emptyArray;

        /**
         * PaoQianOption limit.
         * @member {Array.<number>} limit
         * @memberof mahjong.PaoQianOption
         * @instance
         */
        PaoQianOption.prototype.limit = $util.emptyArray;

        /**
         * Creates a new PaoQianOption instance using the specified properties.
         * @function create
         * @memberof mahjong.PaoQianOption
         * @static
         * @param {mahjong.IPaoQianOption=} [properties] Properties to set
         * @returns {mahjong.PaoQianOption} PaoQianOption instance
         */
        PaoQianOption.create = function create(properties) {
            return new PaoQianOption(properties);
        };

        /**
         * Encodes the specified PaoQianOption message. Does not implicitly {@link mahjong.PaoQianOption.verify|verify} messages.
         * @function encode
         * @memberof mahjong.PaoQianOption
         * @static
         * @param {mahjong.IPaoQianOption} message PaoQianOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaoQianOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.options[i]);
            if (message.limit != null && message.limit.length)
                for (var i = 0; i < message.limit.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.limit[i]);
            return writer;
        };

        /**
         * Encodes the specified PaoQianOption message, length delimited. Does not implicitly {@link mahjong.PaoQianOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.PaoQianOption
         * @static
         * @param {mahjong.IPaoQianOption} message PaoQianOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaoQianOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.PaoQianOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.PaoQianOption} PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaoQianOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.PaoQianOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.options && message.options.length))
                        message.options = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.options.push(reader.int32());
                    } else
                        message.options.push(reader.int32());
                    break;
                case 2:
                    if (!(message.limit && message.limit.length))
                        message.limit = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.limit.push(reader.int32());
                    } else
                        message.limit.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.PaoQianOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.PaoQianOption} PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaoQianOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PaoQianOption message.
         * @function verify
         * @memberof mahjong.PaoQianOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PaoQianOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.options != null && message.hasOwnProperty("options")) {
                if (!Array.isArray(message.options))
                    return "options: array expected";
                for (var i = 0; i < message.options.length; ++i)
                    if (!$util.isInteger(message.options[i]))
                        return "options: integer[] expected";
            }
            if (message.limit != null && message.hasOwnProperty("limit")) {
                if (!Array.isArray(message.limit))
                    return "limit: array expected";
                for (var i = 0; i < message.limit.length; ++i)
                    if (!$util.isInteger(message.limit[i]))
                        return "limit: integer[] expected";
            }
            return null;
        };

        return PaoQianOption;
    })();

    mahjong.UserDingQue = (function() {

        /**
         * Properties of a UserDingQue.
         * @memberof mahjong
         * @interface IUserDingQue
         * @property {number|null} [seatId] UserDingQue seatId
         * @property {number|Long|null} [userId] UserDingQue userId
         * @property {number|null} [option] UserDingQue option
         */

        /**
         * Constructs a new UserDingQue.
         * @memberof mahjong
         * @classdesc Represents a UserDingQue.
         * @implements IUserDingQue
         * @constructor
         * @param {mahjong.IUserDingQue=} [properties] Properties to set
         */
        function UserDingQue(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserDingQue seatId.
         * @member {number} seatId
         * @memberof mahjong.UserDingQue
         * @instance
         */
        UserDingQue.prototype.seatId = 0;

        /**
         * UserDingQue userId.
         * @member {number|Long} userId
         * @memberof mahjong.UserDingQue
         * @instance
         */
        UserDingQue.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserDingQue option.
         * @member {number} option
         * @memberof mahjong.UserDingQue
         * @instance
         */
        UserDingQue.prototype.option = 0;

        /**
         * Creates a new UserDingQue instance using the specified properties.
         * @function create
         * @memberof mahjong.UserDingQue
         * @static
         * @param {mahjong.IUserDingQue=} [properties] Properties to set
         * @returns {mahjong.UserDingQue} UserDingQue instance
         */
        UserDingQue.create = function create(properties) {
            return new UserDingQue(properties);
        };

        /**
         * Encodes the specified UserDingQue message. Does not implicitly {@link mahjong.UserDingQue.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserDingQue
         * @static
         * @param {mahjong.IUserDingQue} message UserDingQue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDingQue.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.option != null && message.hasOwnProperty("option"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.option);
            return writer;
        };

        /**
         * Encodes the specified UserDingQue message, length delimited. Does not implicitly {@link mahjong.UserDingQue.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserDingQue
         * @static
         * @param {mahjong.IUserDingQue} message UserDingQue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDingQue.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserDingQue message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserDingQue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserDingQue} UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserDingQue.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserDingQue();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.option = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserDingQue message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserDingQue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserDingQue} UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserDingQue.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserDingQue message.
         * @function verify
         * @memberof mahjong.UserDingQue
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserDingQue.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.option != null && message.hasOwnProperty("option"))
                if (!$util.isInteger(message.option))
                    return "option: integer expected";
            return null;
        };

        return UserDingQue;
    })();

    mahjong.DingQueOption = (function() {

        /**
         * Properties of a DingQueOption.
         * @memberof mahjong
         * @interface IDingQueOption
         * @property {Array.<number>|null} [options] DingQueOption options
         * @property {Array.<number>|null} [suggestion] DingQueOption suggestion
         */

        /**
         * Constructs a new DingQueOption.
         * @memberof mahjong
         * @classdesc Represents a DingQueOption.
         * @implements IDingQueOption
         * @constructor
         * @param {mahjong.IDingQueOption=} [properties] Properties to set
         */
        function DingQueOption(properties) {
            this.options = [];
            this.suggestion = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DingQueOption options.
         * @member {Array.<number>} options
         * @memberof mahjong.DingQueOption
         * @instance
         */
        DingQueOption.prototype.options = $util.emptyArray;

        /**
         * DingQueOption suggestion.
         * @member {Array.<number>} suggestion
         * @memberof mahjong.DingQueOption
         * @instance
         */
        DingQueOption.prototype.suggestion = $util.emptyArray;

        /**
         * Creates a new DingQueOption instance using the specified properties.
         * @function create
         * @memberof mahjong.DingQueOption
         * @static
         * @param {mahjong.IDingQueOption=} [properties] Properties to set
         * @returns {mahjong.DingQueOption} DingQueOption instance
         */
        DingQueOption.create = function create(properties) {
            return new DingQueOption(properties);
        };

        /**
         * Encodes the specified DingQueOption message. Does not implicitly {@link mahjong.DingQueOption.verify|verify} messages.
         * @function encode
         * @memberof mahjong.DingQueOption
         * @static
         * @param {mahjong.IDingQueOption} message DingQueOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingQueOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.options[i]);
            if (message.suggestion != null && message.suggestion.length)
                for (var i = 0; i < message.suggestion.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.suggestion[i]);
            return writer;
        };

        /**
         * Encodes the specified DingQueOption message, length delimited. Does not implicitly {@link mahjong.DingQueOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.DingQueOption
         * @static
         * @param {mahjong.IDingQueOption} message DingQueOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingQueOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DingQueOption message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.DingQueOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.DingQueOption} DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingQueOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.DingQueOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.options && message.options.length))
                        message.options = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.options.push(reader.int32());
                    } else
                        message.options.push(reader.int32());
                    break;
                case 2:
                    if (!(message.suggestion && message.suggestion.length))
                        message.suggestion = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.suggestion.push(reader.int32());
                    } else
                        message.suggestion.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DingQueOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.DingQueOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.DingQueOption} DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingQueOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DingQueOption message.
         * @function verify
         * @memberof mahjong.DingQueOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DingQueOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.options != null && message.hasOwnProperty("options")) {
                if (!Array.isArray(message.options))
                    return "options: array expected";
                for (var i = 0; i < message.options.length; ++i)
                    if (!$util.isInteger(message.options[i]))
                        return "options: integer[] expected";
            }
            if (message.suggestion != null && message.hasOwnProperty("suggestion")) {
                if (!Array.isArray(message.suggestion))
                    return "suggestion: array expected";
                for (var i = 0; i < message.suggestion.length; ++i)
                    if (!$util.isInteger(message.suggestion[i]))
                        return "suggestion: integer[] expected";
            }
            return null;
        };

        return DingQueOption;
    })();

    mahjong.FanPiGuOption = (function() {

        /**
         * Properties of a FanPiGuOption.
         * @memberof mahjong
         * @interface IFanPiGuOption
         * @property {Array.<number>|null} [cards] FanPiGuOption cards
         */

        /**
         * Constructs a new FanPiGuOption.
         * @memberof mahjong
         * @classdesc Represents a FanPiGuOption.
         * @implements IFanPiGuOption
         * @constructor
         * @param {mahjong.IFanPiGuOption=} [properties] Properties to set
         */
        function FanPiGuOption(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FanPiGuOption cards.
         * @member {Array.<number>} cards
         * @memberof mahjong.FanPiGuOption
         * @instance
         */
        FanPiGuOption.prototype.cards = $util.emptyArray;

        /**
         * Creates a new FanPiGuOption instance using the specified properties.
         * @function create
         * @memberof mahjong.FanPiGuOption
         * @static
         * @param {mahjong.IFanPiGuOption=} [properties] Properties to set
         * @returns {mahjong.FanPiGuOption} FanPiGuOption instance
         */
        FanPiGuOption.create = function create(properties) {
            return new FanPiGuOption(properties);
        };

        /**
         * Encodes the specified FanPiGuOption message. Does not implicitly {@link mahjong.FanPiGuOption.verify|verify} messages.
         * @function encode
         * @memberof mahjong.FanPiGuOption
         * @static
         * @param {mahjong.IFanPiGuOption} message FanPiGuOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanPiGuOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified FanPiGuOption message, length delimited. Does not implicitly {@link mahjong.FanPiGuOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.FanPiGuOption
         * @static
         * @param {mahjong.IFanPiGuOption} message FanPiGuOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanPiGuOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.FanPiGuOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.FanPiGuOption} FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanPiGuOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.FanPiGuOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.FanPiGuOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.FanPiGuOption} FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanPiGuOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FanPiGuOption message.
         * @function verify
         * @memberof mahjong.FanPiGuOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FanPiGuOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            return null;
        };

        return FanPiGuOption;
    })();

    mahjong.UserBreakUpOption = (function() {

        /**
         * Properties of a UserBreakUpOption.
         * @memberof mahjong
         * @interface IUserBreakUpOption
         * @property {number|null} [seatId] UserBreakUpOption seatId
         * @property {number|Long|null} [userId] UserBreakUpOption userId
         * @property {number|null} [isGiveUp] UserBreakUpOption isGiveUp
         */

        /**
         * Constructs a new UserBreakUpOption.
         * @memberof mahjong
         * @classdesc Represents a UserBreakUpOption.
         * @implements IUserBreakUpOption
         * @constructor
         * @param {mahjong.IUserBreakUpOption=} [properties] Properties to set
         */
        function UserBreakUpOption(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserBreakUpOption seatId.
         * @member {number} seatId
         * @memberof mahjong.UserBreakUpOption
         * @instance
         */
        UserBreakUpOption.prototype.seatId = 0;

        /**
         * UserBreakUpOption userId.
         * @member {number|Long} userId
         * @memberof mahjong.UserBreakUpOption
         * @instance
         */
        UserBreakUpOption.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserBreakUpOption isGiveUp.
         * @member {number} isGiveUp
         * @memberof mahjong.UserBreakUpOption
         * @instance
         */
        UserBreakUpOption.prototype.isGiveUp = 0;

        /**
         * Creates a new UserBreakUpOption instance using the specified properties.
         * @function create
         * @memberof mahjong.UserBreakUpOption
         * @static
         * @param {mahjong.IUserBreakUpOption=} [properties] Properties to set
         * @returns {mahjong.UserBreakUpOption} UserBreakUpOption instance
         */
        UserBreakUpOption.create = function create(properties) {
            return new UserBreakUpOption(properties);
        };

        /**
         * Encodes the specified UserBreakUpOption message. Does not implicitly {@link mahjong.UserBreakUpOption.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserBreakUpOption
         * @static
         * @param {mahjong.IUserBreakUpOption} message UserBreakUpOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserBreakUpOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.isGiveUp != null && message.hasOwnProperty("isGiveUp"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.isGiveUp);
            return writer;
        };

        /**
         * Encodes the specified UserBreakUpOption message, length delimited. Does not implicitly {@link mahjong.UserBreakUpOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserBreakUpOption
         * @static
         * @param {mahjong.IUserBreakUpOption} message UserBreakUpOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserBreakUpOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserBreakUpOption message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserBreakUpOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserBreakUpOption} UserBreakUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserBreakUpOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserBreakUpOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.isGiveUp = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserBreakUpOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserBreakUpOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserBreakUpOption} UserBreakUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserBreakUpOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserBreakUpOption message.
         * @function verify
         * @memberof mahjong.UserBreakUpOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserBreakUpOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.isGiveUp != null && message.hasOwnProperty("isGiveUp"))
                if (!$util.isInteger(message.isGiveUp))
                    return "isGiveUp: integer expected";
            return null;
        };

        return UserBreakUpOption;
    })();

    mahjong.FixLaizi = (function() {

        /**
         * Properties of a FixLaizi.
         * @memberof mahjong
         * @interface IFixLaizi
         * @property {number|null} [bankSeatId] FixLaizi bankSeatId
         * @property {number|null} [dice1] FixLaizi dice1
         * @property {number|null} [dice2] FixLaizi dice2
         * @property {Array.<number>|null} [fanCard] FixLaizi fanCard
         * @property {Array.<number>|null} [laizi] FixLaizi laizi
         */

        /**
         * Constructs a new FixLaizi.
         * @memberof mahjong
         * @classdesc Represents a FixLaizi.
         * @implements IFixLaizi
         * @constructor
         * @param {mahjong.IFixLaizi=} [properties] Properties to set
         */
        function FixLaizi(properties) {
            this.fanCard = [];
            this.laizi = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FixLaizi bankSeatId.
         * @member {number} bankSeatId
         * @memberof mahjong.FixLaizi
         * @instance
         */
        FixLaizi.prototype.bankSeatId = 0;

        /**
         * FixLaizi dice1.
         * @member {number} dice1
         * @memberof mahjong.FixLaizi
         * @instance
         */
        FixLaizi.prototype.dice1 = 0;

        /**
         * FixLaizi dice2.
         * @member {number} dice2
         * @memberof mahjong.FixLaizi
         * @instance
         */
        FixLaizi.prototype.dice2 = 0;

        /**
         * FixLaizi fanCard.
         * @member {Array.<number>} fanCard
         * @memberof mahjong.FixLaizi
         * @instance
         */
        FixLaizi.prototype.fanCard = $util.emptyArray;

        /**
         * FixLaizi laizi.
         * @member {Array.<number>} laizi
         * @memberof mahjong.FixLaizi
         * @instance
         */
        FixLaizi.prototype.laizi = $util.emptyArray;

        /**
         * Creates a new FixLaizi instance using the specified properties.
         * @function create
         * @memberof mahjong.FixLaizi
         * @static
         * @param {mahjong.IFixLaizi=} [properties] Properties to set
         * @returns {mahjong.FixLaizi} FixLaizi instance
         */
        FixLaizi.create = function create(properties) {
            return new FixLaizi(properties);
        };

        /**
         * Encodes the specified FixLaizi message. Does not implicitly {@link mahjong.FixLaizi.verify|verify} messages.
         * @function encode
         * @memberof mahjong.FixLaizi
         * @static
         * @param {mahjong.IFixLaizi} message FixLaizi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FixLaizi.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.bankSeatId);
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dice1);
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.dice2);
            if (message.fanCard != null && message.fanCard.length)
                for (var i = 0; i < message.fanCard.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.fanCard[i]);
            if (message.laizi != null && message.laizi.length)
                for (var i = 0; i < message.laizi.length; ++i)
                    writer.uint32(/* id 5, wireType 0 =*/40).int32(message.laizi[i]);
            return writer;
        };

        /**
         * Encodes the specified FixLaizi message, length delimited. Does not implicitly {@link mahjong.FixLaizi.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.FixLaizi
         * @static
         * @param {mahjong.IFixLaizi} message FixLaizi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FixLaizi.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FixLaizi message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.FixLaizi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.FixLaizi} FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FixLaizi.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.FixLaizi();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.bankSeatId = reader.int32();
                    break;
                case 2:
                    message.dice1 = reader.int32();
                    break;
                case 3:
                    message.dice2 = reader.int32();
                    break;
                case 4:
                    if (!(message.fanCard && message.fanCard.length))
                        message.fanCard = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.fanCard.push(reader.int32());
                    } else
                        message.fanCard.push(reader.int32());
                    break;
                case 5:
                    if (!(message.laizi && message.laizi.length))
                        message.laizi = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.laizi.push(reader.int32());
                    } else
                        message.laizi.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FixLaizi message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.FixLaizi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.FixLaizi} FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FixLaizi.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FixLaizi message.
         * @function verify
         * @memberof mahjong.FixLaizi
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FixLaizi.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                if (!$util.isInteger(message.bankSeatId))
                    return "bankSeatId: integer expected";
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                if (!$util.isInteger(message.dice1))
                    return "dice1: integer expected";
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                if (!$util.isInteger(message.dice2))
                    return "dice2: integer expected";
            if (message.fanCard != null && message.hasOwnProperty("fanCard")) {
                if (!Array.isArray(message.fanCard))
                    return "fanCard: array expected";
                for (var i = 0; i < message.fanCard.length; ++i)
                    if (!$util.isInteger(message.fanCard[i]))
                        return "fanCard: integer[] expected";
            }
            if (message.laizi != null && message.hasOwnProperty("laizi")) {
                if (!Array.isArray(message.laizi))
                    return "laizi: array expected";
                for (var i = 0; i < message.laizi.length; ++i)
                    if (!$util.isInteger(message.laizi[i]))
                        return "laizi: integer[] expected";
            }
            return null;
        };

        return FixLaizi;
    })();

    mahjong.CouZhuang = (function() {

        /**
         * Properties of a CouZhuang.
         * @memberof mahjong
         * @interface ICouZhuang
         * @property {number|null} [card] CouZhuang card
         */

        /**
         * Constructs a new CouZhuang.
         * @memberof mahjong
         * @classdesc Represents a CouZhuang.
         * @implements ICouZhuang
         * @constructor
         * @param {mahjong.ICouZhuang=} [properties] Properties to set
         */
        function CouZhuang(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CouZhuang card.
         * @member {number} card
         * @memberof mahjong.CouZhuang
         * @instance
         */
        CouZhuang.prototype.card = 0;

        /**
         * Creates a new CouZhuang instance using the specified properties.
         * @function create
         * @memberof mahjong.CouZhuang
         * @static
         * @param {mahjong.ICouZhuang=} [properties] Properties to set
         * @returns {mahjong.CouZhuang} CouZhuang instance
         */
        CouZhuang.create = function create(properties) {
            return new CouZhuang(properties);
        };

        /**
         * Encodes the specified CouZhuang message. Does not implicitly {@link mahjong.CouZhuang.verify|verify} messages.
         * @function encode
         * @memberof mahjong.CouZhuang
         * @static
         * @param {mahjong.ICouZhuang} message CouZhuang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CouZhuang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.card);
            return writer;
        };

        /**
         * Encodes the specified CouZhuang message, length delimited. Does not implicitly {@link mahjong.CouZhuang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.CouZhuang
         * @static
         * @param {mahjong.ICouZhuang} message CouZhuang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CouZhuang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CouZhuang message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.CouZhuang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.CouZhuang} CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CouZhuang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.CouZhuang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.card = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CouZhuang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.CouZhuang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.CouZhuang} CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CouZhuang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CouZhuang message.
         * @function verify
         * @memberof mahjong.CouZhuang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CouZhuang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            return null;
        };

        return CouZhuang;
    })();

    mahjong.FoldCard = (function() {

        /**
         * Properties of a FoldCard.
         * @memberof mahjong
         * @interface IFoldCard
         * @property {Array.<number>|null} [cards] FoldCard cards
         * @property {number|null} [seatId] FoldCard seatId
         */

        /**
         * Constructs a new FoldCard.
         * @memberof mahjong
         * @classdesc Represents a FoldCard.
         * @implements IFoldCard
         * @constructor
         * @param {mahjong.IFoldCard=} [properties] Properties to set
         */
        function FoldCard(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FoldCard cards.
         * @member {Array.<number>} cards
         * @memberof mahjong.FoldCard
         * @instance
         */
        FoldCard.prototype.cards = $util.emptyArray;

        /**
         * FoldCard seatId.
         * @member {number} seatId
         * @memberof mahjong.FoldCard
         * @instance
         */
        FoldCard.prototype.seatId = 0;

        /**
         * Creates a new FoldCard instance using the specified properties.
         * @function create
         * @memberof mahjong.FoldCard
         * @static
         * @param {mahjong.IFoldCard=} [properties] Properties to set
         * @returns {mahjong.FoldCard} FoldCard instance
         */
        FoldCard.create = function create(properties) {
            return new FoldCard(properties);
        };

        /**
         * Encodes the specified FoldCard message. Does not implicitly {@link mahjong.FoldCard.verify|verify} messages.
         * @function encode
         * @memberof mahjong.FoldCard
         * @static
         * @param {mahjong.IFoldCard} message FoldCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FoldCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seatId);
            return writer;
        };

        /**
         * Encodes the specified FoldCard message, length delimited. Does not implicitly {@link mahjong.FoldCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.FoldCard
         * @static
         * @param {mahjong.IFoldCard} message FoldCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FoldCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FoldCard message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.FoldCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.FoldCard} FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FoldCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.FoldCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                case 2:
                    message.seatId = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FoldCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.FoldCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.FoldCard} FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FoldCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FoldCard message.
         * @function verify
         * @memberof mahjong.FoldCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FoldCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            return null;
        };

        return FoldCard;
    })();

    mahjong.ToWaitGiveup = (function() {

        /**
         * Properties of a ToWaitGiveup.
         * @memberof mahjong
         * @interface IToWaitGiveup
         * @property {Array.<number>|null} [seatIdList] ToWaitGiveup seatIdList
         */

        /**
         * Constructs a new ToWaitGiveup.
         * @memberof mahjong
         * @classdesc Represents a ToWaitGiveup.
         * @implements IToWaitGiveup
         * @constructor
         * @param {mahjong.IToWaitGiveup=} [properties] Properties to set
         */
        function ToWaitGiveup(properties) {
            this.seatIdList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ToWaitGiveup seatIdList.
         * @member {Array.<number>} seatIdList
         * @memberof mahjong.ToWaitGiveup
         * @instance
         */
        ToWaitGiveup.prototype.seatIdList = $util.emptyArray;

        /**
         * Creates a new ToWaitGiveup instance using the specified properties.
         * @function create
         * @memberof mahjong.ToWaitGiveup
         * @static
         * @param {mahjong.IToWaitGiveup=} [properties] Properties to set
         * @returns {mahjong.ToWaitGiveup} ToWaitGiveup instance
         */
        ToWaitGiveup.create = function create(properties) {
            return new ToWaitGiveup(properties);
        };

        /**
         * Encodes the specified ToWaitGiveup message. Does not implicitly {@link mahjong.ToWaitGiveup.verify|verify} messages.
         * @function encode
         * @memberof mahjong.ToWaitGiveup
         * @static
         * @param {mahjong.IToWaitGiveup} message ToWaitGiveup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ToWaitGiveup.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatIdList != null && message.seatIdList.length)
                for (var i = 0; i < message.seatIdList.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatIdList[i]);
            return writer;
        };

        /**
         * Encodes the specified ToWaitGiveup message, length delimited. Does not implicitly {@link mahjong.ToWaitGiveup.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.ToWaitGiveup
         * @static
         * @param {mahjong.IToWaitGiveup} message ToWaitGiveup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ToWaitGiveup.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.ToWaitGiveup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.ToWaitGiveup} ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ToWaitGiveup.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.ToWaitGiveup();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.seatIdList && message.seatIdList.length))
                        message.seatIdList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.seatIdList.push(reader.int32());
                    } else
                        message.seatIdList.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.ToWaitGiveup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.ToWaitGiveup} ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ToWaitGiveup.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ToWaitGiveup message.
         * @function verify
         * @memberof mahjong.ToWaitGiveup
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ToWaitGiveup.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatIdList != null && message.hasOwnProperty("seatIdList")) {
                if (!Array.isArray(message.seatIdList))
                    return "seatIdList: array expected";
                for (var i = 0; i < message.seatIdList.length; ++i)
                    if (!$util.isInteger(message.seatIdList[i]))
                        return "seatIdList: integer[] expected";
            }
            return null;
        };

        return ToWaitGiveup;
    })();

    mahjong.BuHua = (function() {

        /**
         * Properties of a BuHua.
         * @memberof mahjong
         * @interface IBuHua
         * @property {number|null} [seatId] BuHua seatId
         * @property {Array.<number>|null} [huaCards] BuHua huaCards
         * @property {Array.<number>|null} [newCards] BuHua newCards
         * @property {Array.<number>|null} [newHuaCards] BuHua newHuaCards
         */

        /**
         * Constructs a new BuHua.
         * @memberof mahjong
         * @classdesc Represents a BuHua.
         * @implements IBuHua
         * @constructor
         * @param {mahjong.IBuHua=} [properties] Properties to set
         */
        function BuHua(properties) {
            this.huaCards = [];
            this.newCards = [];
            this.newHuaCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BuHua seatId.
         * @member {number} seatId
         * @memberof mahjong.BuHua
         * @instance
         */
        BuHua.prototype.seatId = 0;

        /**
         * BuHua huaCards.
         * @member {Array.<number>} huaCards
         * @memberof mahjong.BuHua
         * @instance
         */
        BuHua.prototype.huaCards = $util.emptyArray;

        /**
         * BuHua newCards.
         * @member {Array.<number>} newCards
         * @memberof mahjong.BuHua
         * @instance
         */
        BuHua.prototype.newCards = $util.emptyArray;

        /**
         * BuHua newHuaCards.
         * @member {Array.<number>} newHuaCards
         * @memberof mahjong.BuHua
         * @instance
         */
        BuHua.prototype.newHuaCards = $util.emptyArray;

        /**
         * Creates a new BuHua instance using the specified properties.
         * @function create
         * @memberof mahjong.BuHua
         * @static
         * @param {mahjong.IBuHua=} [properties] Properties to set
         * @returns {mahjong.BuHua} BuHua instance
         */
        BuHua.create = function create(properties) {
            return new BuHua(properties);
        };

        /**
         * Encodes the specified BuHua message. Does not implicitly {@link mahjong.BuHua.verify|verify} messages.
         * @function encode
         * @memberof mahjong.BuHua
         * @static
         * @param {mahjong.IBuHua} message BuHua message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BuHua.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.huaCards != null && message.huaCards.length)
                for (var i = 0; i < message.huaCards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.huaCards[i]);
            if (message.newCards != null && message.newCards.length)
                for (var i = 0; i < message.newCards.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.newCards[i]);
            if (message.newHuaCards != null && message.newHuaCards.length)
                for (var i = 0; i < message.newHuaCards.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.newHuaCards[i]);
            return writer;
        };

        /**
         * Encodes the specified BuHua message, length delimited. Does not implicitly {@link mahjong.BuHua.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.BuHua
         * @static
         * @param {mahjong.IBuHua} message BuHua message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BuHua.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BuHua message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.BuHua
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.BuHua} BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BuHua.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.BuHua();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    if (!(message.huaCards && message.huaCards.length))
                        message.huaCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.huaCards.push(reader.int32());
                    } else
                        message.huaCards.push(reader.int32());
                    break;
                case 3:
                    if (!(message.newCards && message.newCards.length))
                        message.newCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.newCards.push(reader.int32());
                    } else
                        message.newCards.push(reader.int32());
                    break;
                case 4:
                    if (!(message.newHuaCards && message.newHuaCards.length))
                        message.newHuaCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.newHuaCards.push(reader.int32());
                    } else
                        message.newHuaCards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BuHua message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.BuHua
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.BuHua} BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BuHua.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BuHua message.
         * @function verify
         * @memberof mahjong.BuHua
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BuHua.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.huaCards != null && message.hasOwnProperty("huaCards")) {
                if (!Array.isArray(message.huaCards))
                    return "huaCards: array expected";
                for (var i = 0; i < message.huaCards.length; ++i)
                    if (!$util.isInteger(message.huaCards[i]))
                        return "huaCards: integer[] expected";
            }
            if (message.newCards != null && message.hasOwnProperty("newCards")) {
                if (!Array.isArray(message.newCards))
                    return "newCards: array expected";
                for (var i = 0; i < message.newCards.length; ++i)
                    if (!$util.isInteger(message.newCards[i]))
                        return "newCards: integer[] expected";
            }
            if (message.newHuaCards != null && message.hasOwnProperty("newHuaCards")) {
                if (!Array.isArray(message.newHuaCards))
                    return "newHuaCards: array expected";
                for (var i = 0; i < message.newHuaCards.length; ++i)
                    if (!$util.isInteger(message.newHuaCards[i]))
                        return "newHuaCards: integer[] expected";
            }
            return null;
        };

        return BuHua;
    })();

    mahjong.ExChangeCardOption = (function() {

        /**
         * Properties of an ExChangeCardOption.
         * @memberof mahjong
         * @interface IExChangeCardOption
         * @property {Array.<number>|null} [cardList] ExChangeCardOption cardList
         */

        /**
         * Constructs a new ExChangeCardOption.
         * @memberof mahjong
         * @classdesc Represents an ExChangeCardOption.
         * @implements IExChangeCardOption
         * @constructor
         * @param {mahjong.IExChangeCardOption=} [properties] Properties to set
         */
        function ExChangeCardOption(properties) {
            this.cardList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ExChangeCardOption cardList.
         * @member {Array.<number>} cardList
         * @memberof mahjong.ExChangeCardOption
         * @instance
         */
        ExChangeCardOption.prototype.cardList = $util.emptyArray;

        /**
         * Creates a new ExChangeCardOption instance using the specified properties.
         * @function create
         * @memberof mahjong.ExChangeCardOption
         * @static
         * @param {mahjong.IExChangeCardOption=} [properties] Properties to set
         * @returns {mahjong.ExChangeCardOption} ExChangeCardOption instance
         */
        ExChangeCardOption.create = function create(properties) {
            return new ExChangeCardOption(properties);
        };

        /**
         * Encodes the specified ExChangeCardOption message. Does not implicitly {@link mahjong.ExChangeCardOption.verify|verify} messages.
         * @function encode
         * @memberof mahjong.ExChangeCardOption
         * @static
         * @param {mahjong.IExChangeCardOption} message ExChangeCardOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ExChangeCardOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cardList != null && message.cardList.length)
                for (var i = 0; i < message.cardList.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cardList[i]);
            return writer;
        };

        /**
         * Encodes the specified ExChangeCardOption message, length delimited. Does not implicitly {@link mahjong.ExChangeCardOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.ExChangeCardOption
         * @static
         * @param {mahjong.IExChangeCardOption} message ExChangeCardOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ExChangeCardOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.ExChangeCardOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.ExChangeCardOption} ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ExChangeCardOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.ExChangeCardOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cardList && message.cardList.length))
                        message.cardList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardList.push(reader.int32());
                    } else
                        message.cardList.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.ExChangeCardOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.ExChangeCardOption} ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ExChangeCardOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ExChangeCardOption message.
         * @function verify
         * @memberof mahjong.ExChangeCardOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ExChangeCardOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cardList != null && message.hasOwnProperty("cardList")) {
                if (!Array.isArray(message.cardList))
                    return "cardList: array expected";
                for (var i = 0; i < message.cardList.length; ++i)
                    if (!$util.isInteger(message.cardList[i]))
                        return "cardList: integer[] expected";
            }
            return null;
        };

        return ExChangeCardOption;
    })();

    mahjong.UserExChangeCard = (function() {

        /**
         * Properties of a UserExChangeCard.
         * @memberof mahjong
         * @interface IUserExChangeCard
         * @property {number|null} [seatId] UserExChangeCard seatId
         * @property {number|Long|null} [userId] UserExChangeCard userId
         * @property {Array.<number>|null} [cardList] UserExChangeCard cardList
         */

        /**
         * Constructs a new UserExChangeCard.
         * @memberof mahjong
         * @classdesc Represents a UserExChangeCard.
         * @implements IUserExChangeCard
         * @constructor
         * @param {mahjong.IUserExChangeCard=} [properties] Properties to set
         */
        function UserExChangeCard(properties) {
            this.cardList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserExChangeCard seatId.
         * @member {number} seatId
         * @memberof mahjong.UserExChangeCard
         * @instance
         */
        UserExChangeCard.prototype.seatId = 0;

        /**
         * UserExChangeCard userId.
         * @member {number|Long} userId
         * @memberof mahjong.UserExChangeCard
         * @instance
         */
        UserExChangeCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserExChangeCard cardList.
         * @member {Array.<number>} cardList
         * @memberof mahjong.UserExChangeCard
         * @instance
         */
        UserExChangeCard.prototype.cardList = $util.emptyArray;

        /**
         * Creates a new UserExChangeCard instance using the specified properties.
         * @function create
         * @memberof mahjong.UserExChangeCard
         * @static
         * @param {mahjong.IUserExChangeCard=} [properties] Properties to set
         * @returns {mahjong.UserExChangeCard} UserExChangeCard instance
         */
        UserExChangeCard.create = function create(properties) {
            return new UserExChangeCard(properties);
        };

        /**
         * Encodes the specified UserExChangeCard message. Does not implicitly {@link mahjong.UserExChangeCard.verify|verify} messages.
         * @function encode
         * @memberof mahjong.UserExChangeCard
         * @static
         * @param {mahjong.IUserExChangeCard} message UserExChangeCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserExChangeCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.cardList != null && message.cardList.length)
                for (var i = 0; i < message.cardList.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.cardList[i]);
            return writer;
        };

        /**
         * Encodes the specified UserExChangeCard message, length delimited. Does not implicitly {@link mahjong.UserExChangeCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.UserExChangeCard
         * @static
         * @param {mahjong.IUserExChangeCard} message UserExChangeCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserExChangeCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.UserExChangeCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.UserExChangeCard} UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserExChangeCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.UserExChangeCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    if (!(message.cardList && message.cardList.length))
                        message.cardList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardList.push(reader.int32());
                    } else
                        message.cardList.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.UserExChangeCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.UserExChangeCard} UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserExChangeCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserExChangeCard message.
         * @function verify
         * @memberof mahjong.UserExChangeCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserExChangeCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.cardList != null && message.hasOwnProperty("cardList")) {
                if (!Array.isArray(message.cardList))
                    return "cardList: array expected";
                for (var i = 0; i < message.cardList.length; ++i)
                    if (!$util.isInteger(message.cardList[i]))
                        return "cardList: integer[] expected";
            }
            return null;
        };

        return UserExChangeCard;
    })();

    mahjong.MaiDuanMenUser = (function() {

        /**
         * Properties of a MaiDuanMenUser.
         * @memberof mahjong
         * @interface IMaiDuanMenUser
         * @property {number|null} [seatId] MaiDuanMenUser seatId
         * @property {number|null} [dice1] MaiDuanMenUser dice1
         * @property {number|null} [dice2] MaiDuanMenUser dice2
         */

        /**
         * Constructs a new MaiDuanMenUser.
         * @memberof mahjong
         * @classdesc Represents a MaiDuanMenUser.
         * @implements IMaiDuanMenUser
         * @constructor
         * @param {mahjong.IMaiDuanMenUser=} [properties] Properties to set
         */
        function MaiDuanMenUser(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MaiDuanMenUser seatId.
         * @member {number} seatId
         * @memberof mahjong.MaiDuanMenUser
         * @instance
         */
        MaiDuanMenUser.prototype.seatId = 0;

        /**
         * MaiDuanMenUser dice1.
         * @member {number} dice1
         * @memberof mahjong.MaiDuanMenUser
         * @instance
         */
        MaiDuanMenUser.prototype.dice1 = 0;

        /**
         * MaiDuanMenUser dice2.
         * @member {number} dice2
         * @memberof mahjong.MaiDuanMenUser
         * @instance
         */
        MaiDuanMenUser.prototype.dice2 = 0;

        /**
         * Creates a new MaiDuanMenUser instance using the specified properties.
         * @function create
         * @memberof mahjong.MaiDuanMenUser
         * @static
         * @param {mahjong.IMaiDuanMenUser=} [properties] Properties to set
         * @returns {mahjong.MaiDuanMenUser} MaiDuanMenUser instance
         */
        MaiDuanMenUser.create = function create(properties) {
            return new MaiDuanMenUser(properties);
        };

        /**
         * Encodes the specified MaiDuanMenUser message. Does not implicitly {@link mahjong.MaiDuanMenUser.verify|verify} messages.
         * @function encode
         * @memberof mahjong.MaiDuanMenUser
         * @static
         * @param {mahjong.IMaiDuanMenUser} message MaiDuanMenUser message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenUser.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dice1);
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.dice2);
            return writer;
        };

        /**
         * Encodes the specified MaiDuanMenUser message, length delimited. Does not implicitly {@link mahjong.MaiDuanMenUser.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.MaiDuanMenUser
         * @static
         * @param {mahjong.IMaiDuanMenUser} message MaiDuanMenUser message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenUser.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.MaiDuanMenUser
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.MaiDuanMenUser} MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiDuanMenUser.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.MaiDuanMenUser();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.dice1 = reader.int32();
                    break;
                case 3:
                    message.dice2 = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.MaiDuanMenUser
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.MaiDuanMenUser} MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiDuanMenUser.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MaiDuanMenUser message.
         * @function verify
         * @memberof mahjong.MaiDuanMenUser
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MaiDuanMenUser.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                if (!$util.isInteger(message.dice1))
                    return "dice1: integer expected";
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                if (!$util.isInteger(message.dice2))
                    return "dice2: integer expected";
            return null;
        };

        return MaiDuanMenUser;
    })();

    mahjong.MaiDuanMenResult = (function() {

        /**
         * Properties of a MaiDuanMenResult.
         * @memberof mahjong
         * @interface IMaiDuanMenResult
         * @property {number|null} [seatId] MaiDuanMenResult seatId
         * @property {number|null} [option] MaiDuanMenResult option
         */

        /**
         * Constructs a new MaiDuanMenResult.
         * @memberof mahjong
         * @classdesc Represents a MaiDuanMenResult.
         * @implements IMaiDuanMenResult
         * @constructor
         * @param {mahjong.IMaiDuanMenResult=} [properties] Properties to set
         */
        function MaiDuanMenResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MaiDuanMenResult seatId.
         * @member {number} seatId
         * @memberof mahjong.MaiDuanMenResult
         * @instance
         */
        MaiDuanMenResult.prototype.seatId = 0;

        /**
         * MaiDuanMenResult option.
         * @member {number} option
         * @memberof mahjong.MaiDuanMenResult
         * @instance
         */
        MaiDuanMenResult.prototype.option = 0;

        /**
         * Creates a new MaiDuanMenResult instance using the specified properties.
         * @function create
         * @memberof mahjong.MaiDuanMenResult
         * @static
         * @param {mahjong.IMaiDuanMenResult=} [properties] Properties to set
         * @returns {mahjong.MaiDuanMenResult} MaiDuanMenResult instance
         */
        MaiDuanMenResult.create = function create(properties) {
            return new MaiDuanMenResult(properties);
        };

        /**
         * Encodes the specified MaiDuanMenResult message. Does not implicitly {@link mahjong.MaiDuanMenResult.verify|verify} messages.
         * @function encode
         * @memberof mahjong.MaiDuanMenResult
         * @static
         * @param {mahjong.IMaiDuanMenResult} message MaiDuanMenResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.option != null && message.hasOwnProperty("option"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.option);
            return writer;
        };

        /**
         * Encodes the specified MaiDuanMenResult message, length delimited. Does not implicitly {@link mahjong.MaiDuanMenResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.MaiDuanMenResult
         * @static
         * @param {mahjong.IMaiDuanMenResult} message MaiDuanMenResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.MaiDuanMenResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.MaiDuanMenResult} MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiDuanMenResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.MaiDuanMenResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.option = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.MaiDuanMenResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.MaiDuanMenResult} MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiDuanMenResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MaiDuanMenResult message.
         * @function verify
         * @memberof mahjong.MaiDuanMenResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MaiDuanMenResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.option != null && message.hasOwnProperty("option"))
                if (!$util.isInteger(message.option))
                    return "option: integer expected";
            return null;
        };

        return MaiDuanMenResult;
    })();

    mahjong.ShuaiQiang = (function() {

        /**
         * Properties of a ShuaiQiang.
         * @memberof mahjong
         * @interface IShuaiQiang
         * @property {number|null} [seatId] ShuaiQiang seatId
         * @property {number|Long|null} [userId] ShuaiQiang userId
         * @property {number|null} [card1] ShuaiQiang card1
         * @property {number|null} [card2] ShuaiQiang card2
         */

        /**
         * Constructs a new ShuaiQiang.
         * @memberof mahjong
         * @classdesc Represents a ShuaiQiang.
         * @implements IShuaiQiang
         * @constructor
         * @param {mahjong.IShuaiQiang=} [properties] Properties to set
         */
        function ShuaiQiang(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShuaiQiang seatId.
         * @member {number} seatId
         * @memberof mahjong.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.seatId = 0;

        /**
         * ShuaiQiang userId.
         * @member {number|Long} userId
         * @memberof mahjong.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ShuaiQiang card1.
         * @member {number} card1
         * @memberof mahjong.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.card1 = 0;

        /**
         * ShuaiQiang card2.
         * @member {number} card2
         * @memberof mahjong.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.card2 = 0;

        /**
         * Creates a new ShuaiQiang instance using the specified properties.
         * @function create
         * @memberof mahjong.ShuaiQiang
         * @static
         * @param {mahjong.IShuaiQiang=} [properties] Properties to set
         * @returns {mahjong.ShuaiQiang} ShuaiQiang instance
         */
        ShuaiQiang.create = function create(properties) {
            return new ShuaiQiang(properties);
        };

        /**
         * Encodes the specified ShuaiQiang message. Does not implicitly {@link mahjong.ShuaiQiang.verify|verify} messages.
         * @function encode
         * @memberof mahjong.ShuaiQiang
         * @static
         * @param {mahjong.IShuaiQiang} message ShuaiQiang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShuaiQiang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.card1 != null && message.hasOwnProperty("card1"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.card1);
            if (message.card2 != null && message.hasOwnProperty("card2"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.card2);
            return writer;
        };

        /**
         * Encodes the specified ShuaiQiang message, length delimited. Does not implicitly {@link mahjong.ShuaiQiang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.ShuaiQiang
         * @static
         * @param {mahjong.IShuaiQiang} message ShuaiQiang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShuaiQiang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.ShuaiQiang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.ShuaiQiang} ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShuaiQiang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.ShuaiQiang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.card1 = reader.int32();
                    break;
                case 4:
                    message.card2 = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.ShuaiQiang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.ShuaiQiang} ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShuaiQiang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ShuaiQiang message.
         * @function verify
         * @memberof mahjong.ShuaiQiang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ShuaiQiang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.card1 != null && message.hasOwnProperty("card1"))
                if (!$util.isInteger(message.card1))
                    return "card1: integer expected";
            if (message.card2 != null && message.hasOwnProperty("card2"))
                if (!$util.isInteger(message.card2))
                    return "card2: integer expected";
            return null;
        };

        return ShuaiQiang;
    })();

    mahjong.BloodWarSettle = (function() {

        /**
         * Properties of a BloodWarSettle.
         * @memberof mahjong
         * @interface IBloodWarSettle
         * @property {Array.<mahjong_common.IPlayerStatus>|null} [status] BloodWarSettle status
         * @property {Array.<mahjong_common.ISettleDetails>|null} [details] BloodWarSettle details
         * @property {Array.<mahjong_common.IBloodSettleInfo>|null} [settleInfo] BloodWarSettle settleInfo
         * @property {number|null} [isReconnect] BloodWarSettle isReconnect
         */

        /**
         * Constructs a new BloodWarSettle.
         * @memberof mahjong
         * @classdesc Represents a BloodWarSettle.
         * @implements IBloodWarSettle
         * @constructor
         * @param {mahjong.IBloodWarSettle=} [properties] Properties to set
         */
        function BloodWarSettle(properties) {
            this.status = [];
            this.details = [];
            this.settleInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BloodWarSettle status.
         * @member {Array.<mahjong_common.IPlayerStatus>} status
         * @memberof mahjong.BloodWarSettle
         * @instance
         */
        BloodWarSettle.prototype.status = $util.emptyArray;

        /**
         * BloodWarSettle details.
         * @member {Array.<mahjong_common.ISettleDetails>} details
         * @memberof mahjong.BloodWarSettle
         * @instance
         */
        BloodWarSettle.prototype.details = $util.emptyArray;

        /**
         * BloodWarSettle settleInfo.
         * @member {Array.<mahjong_common.IBloodSettleInfo>} settleInfo
         * @memberof mahjong.BloodWarSettle
         * @instance
         */
        BloodWarSettle.prototype.settleInfo = $util.emptyArray;

        /**
         * BloodWarSettle isReconnect.
         * @member {number} isReconnect
         * @memberof mahjong.BloodWarSettle
         * @instance
         */
        BloodWarSettle.prototype.isReconnect = 0;

        /**
         * Creates a new BloodWarSettle instance using the specified properties.
         * @function create
         * @memberof mahjong.BloodWarSettle
         * @static
         * @param {mahjong.IBloodWarSettle=} [properties] Properties to set
         * @returns {mahjong.BloodWarSettle} BloodWarSettle instance
         */
        BloodWarSettle.create = function create(properties) {
            return new BloodWarSettle(properties);
        };

        /**
         * Encodes the specified BloodWarSettle message. Does not implicitly {@link mahjong.BloodWarSettle.verify|verify} messages.
         * @function encode
         * @memberof mahjong.BloodWarSettle
         * @static
         * @param {mahjong.IBloodWarSettle} message BloodWarSettle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BloodWarSettle.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.status != null && message.status.length)
                for (var i = 0; i < message.status.length; ++i)
                    $root.mahjong_common.PlayerStatus.encode(message.status[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.details != null && message.details.length)
                for (var i = 0; i < message.details.length; ++i)
                    $root.mahjong_common.SettleDetails.encode(message.details[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.settleInfo != null && message.settleInfo.length)
                for (var i = 0; i < message.settleInfo.length; ++i)
                    $root.mahjong_common.BloodSettleInfo.encode(message.settleInfo[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.isReconnect != null && message.hasOwnProperty("isReconnect"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.isReconnect);
            return writer;
        };

        /**
         * Encodes the specified BloodWarSettle message, length delimited. Does not implicitly {@link mahjong.BloodWarSettle.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.BloodWarSettle
         * @static
         * @param {mahjong.IBloodWarSettle} message BloodWarSettle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BloodWarSettle.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BloodWarSettle message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.BloodWarSettle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.BloodWarSettle} BloodWarSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BloodWarSettle.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.BloodWarSettle();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.status && message.status.length))
                        message.status = [];
                    message.status.push($root.mahjong_common.PlayerStatus.decode(reader, reader.uint32()));
                    break;
                case 2:
                    if (!(message.details && message.details.length))
                        message.details = [];
                    message.details.push($root.mahjong_common.SettleDetails.decode(reader, reader.uint32()));
                    break;
                case 3:
                    if (!(message.settleInfo && message.settleInfo.length))
                        message.settleInfo = [];
                    message.settleInfo.push($root.mahjong_common.BloodSettleInfo.decode(reader, reader.uint32()));
                    break;
                case 4:
                    message.isReconnect = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BloodWarSettle message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.BloodWarSettle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.BloodWarSettle} BloodWarSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BloodWarSettle.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BloodWarSettle message.
         * @function verify
         * @memberof mahjong.BloodWarSettle
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BloodWarSettle.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.status != null && message.hasOwnProperty("status")) {
                if (!Array.isArray(message.status))
                    return "status: array expected";
                for (var i = 0; i < message.status.length; ++i) {
                    var error = $root.mahjong_common.PlayerStatus.verify(message.status[i]);
                    if (error)
                        return "status." + error;
                }
            }
            if (message.details != null && message.hasOwnProperty("details")) {
                if (!Array.isArray(message.details))
                    return "details: array expected";
                for (var i = 0; i < message.details.length; ++i) {
                    var error = $root.mahjong_common.SettleDetails.verify(message.details[i]);
                    if (error)
                        return "details." + error;
                }
            }
            if (message.settleInfo != null && message.hasOwnProperty("settleInfo")) {
                if (!Array.isArray(message.settleInfo))
                    return "settleInfo: array expected";
                for (var i = 0; i < message.settleInfo.length; ++i) {
                    var error = $root.mahjong_common.BloodSettleInfo.verify(message.settleInfo[i]);
                    if (error)
                        return "settleInfo." + error;
                }
            }
            if (message.isReconnect != null && message.hasOwnProperty("isReconnect"))
                if (!$util.isInteger(message.isReconnect))
                    return "isReconnect: integer expected";
            return null;
        };

        return BloodWarSettle;
    })();

    mahjong.BloodWarLeave = (function() {

        /**
         * Properties of a BloodWarLeave.
         * @memberof mahjong
         * @interface IBloodWarLeave
         * @property {number|Long|null} [userId] BloodWarLeave userId
         */

        /**
         * Constructs a new BloodWarLeave.
         * @memberof mahjong
         * @classdesc Represents a BloodWarLeave.
         * @implements IBloodWarLeave
         * @constructor
         * @param {mahjong.IBloodWarLeave=} [properties] Properties to set
         */
        function BloodWarLeave(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BloodWarLeave userId.
         * @member {number|Long} userId
         * @memberof mahjong.BloodWarLeave
         * @instance
         */
        BloodWarLeave.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new BloodWarLeave instance using the specified properties.
         * @function create
         * @memberof mahjong.BloodWarLeave
         * @static
         * @param {mahjong.IBloodWarLeave=} [properties] Properties to set
         * @returns {mahjong.BloodWarLeave} BloodWarLeave instance
         */
        BloodWarLeave.create = function create(properties) {
            return new BloodWarLeave(properties);
        };

        /**
         * Encodes the specified BloodWarLeave message. Does not implicitly {@link mahjong.BloodWarLeave.verify|verify} messages.
         * @function encode
         * @memberof mahjong.BloodWarLeave
         * @static
         * @param {mahjong.IBloodWarLeave} message BloodWarLeave message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BloodWarLeave.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.userId);
            return writer;
        };

        /**
         * Encodes the specified BloodWarLeave message, length delimited. Does not implicitly {@link mahjong.BloodWarLeave.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.BloodWarLeave
         * @static
         * @param {mahjong.IBloodWarLeave} message BloodWarLeave message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BloodWarLeave.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BloodWarLeave message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.BloodWarLeave
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.BloodWarLeave} BloodWarLeave
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BloodWarLeave.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.BloodWarLeave();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.int64();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BloodWarLeave message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.BloodWarLeave
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.BloodWarLeave} BloodWarLeave
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BloodWarLeave.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BloodWarLeave message.
         * @function verify
         * @memberof mahjong.BloodWarLeave
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BloodWarLeave.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            return null;
        };

        return BloodWarLeave;
    })();

    mahjong.TingAndAutoZimo = (function() {

        /**
         * Properties of a TingAndAutoZimo.
         * @memberof mahjong
         * @interface ITingAndAutoZimo
         * @property {number|null} ["switch"] TingAndAutoZimo switch
         * @property {number|null} [ret] TingAndAutoZimo ret
         */

        /**
         * Constructs a new TingAndAutoZimo.
         * @memberof mahjong
         * @classdesc Represents a TingAndAutoZimo.
         * @implements ITingAndAutoZimo
         * @constructor
         * @param {mahjong.ITingAndAutoZimo=} [properties] Properties to set
         */
        function TingAndAutoZimo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TingAndAutoZimo switch.
         * @member {number} switch
         * @memberof mahjong.TingAndAutoZimo
         * @instance
         */
        TingAndAutoZimo.prototype["switch"] = 0;

        /**
         * TingAndAutoZimo ret.
         * @member {number} ret
         * @memberof mahjong.TingAndAutoZimo
         * @instance
         */
        TingAndAutoZimo.prototype.ret = 0;

        /**
         * Creates a new TingAndAutoZimo instance using the specified properties.
         * @function create
         * @memberof mahjong.TingAndAutoZimo
         * @static
         * @param {mahjong.ITingAndAutoZimo=} [properties] Properties to set
         * @returns {mahjong.TingAndAutoZimo} TingAndAutoZimo instance
         */
        TingAndAutoZimo.create = function create(properties) {
            return new TingAndAutoZimo(properties);
        };

        /**
         * Encodes the specified TingAndAutoZimo message. Does not implicitly {@link mahjong.TingAndAutoZimo.verify|verify} messages.
         * @function encode
         * @memberof mahjong.TingAndAutoZimo
         * @static
         * @param {mahjong.ITingAndAutoZimo} message TingAndAutoZimo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TingAndAutoZimo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message["switch"] != null && message.hasOwnProperty("switch"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message["switch"]);
            if (message.ret != null && message.hasOwnProperty("ret"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ret);
            return writer;
        };

        /**
         * Encodes the specified TingAndAutoZimo message, length delimited. Does not implicitly {@link mahjong.TingAndAutoZimo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong.TingAndAutoZimo
         * @static
         * @param {mahjong.ITingAndAutoZimo} message TingAndAutoZimo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TingAndAutoZimo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TingAndAutoZimo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong.TingAndAutoZimo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong.TingAndAutoZimo} TingAndAutoZimo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TingAndAutoZimo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong.TingAndAutoZimo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message["switch"] = reader.int32();
                    break;
                case 2:
                    message.ret = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TingAndAutoZimo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong.TingAndAutoZimo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong.TingAndAutoZimo} TingAndAutoZimo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TingAndAutoZimo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TingAndAutoZimo message.
         * @function verify
         * @memberof mahjong.TingAndAutoZimo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TingAndAutoZimo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message["switch"] != null && message.hasOwnProperty("switch"))
                if (!$util.isInteger(message["switch"]))
                    return "switch: integer expected";
            if (message.ret != null && message.hasOwnProperty("ret"))
                if (!$util.isInteger(message.ret))
                    return "ret: integer expected";
            return null;
        };

        return TingAndAutoZimo;
    })();

    return mahjong;
})();

$root.mahjong_common = (function() {

    /**
     * Namespace mahjong_common.
     * @exports mahjong_common
     * @namespace
     */
    var mahjong_common = {};

    mahjong_common.Card = (function() {

        /**
         * Properties of a Card.
         * @memberof mahjong_common
         * @interface ICard
         * @property {number|null} [card] Card card
         * @property {number|null} [status] Card status
         */

        /**
         * Constructs a new Card.
         * @memberof mahjong_common
         * @classdesc Represents a Card.
         * @implements ICard
         * @constructor
         * @param {mahjong_common.ICard=} [properties] Properties to set
         */
        function Card(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Card card.
         * @member {number} card
         * @memberof mahjong_common.Card
         * @instance
         */
        Card.prototype.card = 0;

        /**
         * Card status.
         * @member {number} status
         * @memberof mahjong_common.Card
         * @instance
         */
        Card.prototype.status = 0;

        /**
         * Creates a new Card instance using the specified properties.
         * @function create
         * @memberof mahjong_common.Card
         * @static
         * @param {mahjong_common.ICard=} [properties] Properties to set
         * @returns {mahjong_common.Card} Card instance
         */
        Card.create = function create(properties) {
            return new Card(properties);
        };

        /**
         * Encodes the specified Card message. Does not implicitly {@link mahjong_common.Card.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.Card
         * @static
         * @param {mahjong_common.ICard} message Card message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Card.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.card);
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.status);
            return writer;
        };

        /**
         * Encodes the specified Card message, length delimited. Does not implicitly {@link mahjong_common.Card.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.Card
         * @static
         * @param {mahjong_common.ICard} message Card message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Card.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Card message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.Card
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.Card} Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Card.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.Card();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.card = reader.int32();
                    break;
                case 2:
                    message.status = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Card message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.Card
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.Card} Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Card.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Card message.
         * @function verify
         * @memberof mahjong_common.Card
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Card.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            return null;
        };

        return Card;
    })();

    mahjong_common.Cards = (function() {

        /**
         * Properties of a Cards.
         * @memberof mahjong_common
         * @interface ICards
         * @property {Array.<number>|null} [cards] Cards cards
         */

        /**
         * Constructs a new Cards.
         * @memberof mahjong_common
         * @classdesc Represents a Cards.
         * @implements ICards
         * @constructor
         * @param {mahjong_common.ICards=} [properties] Properties to set
         */
        function Cards(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Cards cards.
         * @member {Array.<number>} cards
         * @memberof mahjong_common.Cards
         * @instance
         */
        Cards.prototype.cards = $util.emptyArray;

        /**
         * Creates a new Cards instance using the specified properties.
         * @function create
         * @memberof mahjong_common.Cards
         * @static
         * @param {mahjong_common.ICards=} [properties] Properties to set
         * @returns {mahjong_common.Cards} Cards instance
         */
        Cards.create = function create(properties) {
            return new Cards(properties);
        };

        /**
         * Encodes the specified Cards message. Does not implicitly {@link mahjong_common.Cards.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.Cards
         * @static
         * @param {mahjong_common.ICards} message Cards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Cards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified Cards message, length delimited. Does not implicitly {@link mahjong_common.Cards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.Cards
         * @static
         * @param {mahjong_common.ICards} message Cards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Cards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Cards message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.Cards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.Cards} Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Cards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.Cards();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Cards message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.Cards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.Cards} Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Cards.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Cards message.
         * @function verify
         * @memberof mahjong_common.Cards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Cards.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            return null;
        };

        return Cards;
    })();

    mahjong_common.OpGroup = (function() {

        /**
         * Properties of an OpGroup.
         * @memberof mahjong_common
         * @interface IOpGroup
         * @property {number|Long|null} [opCode] OpGroup opCode
         * @property {Array.<mahjong_common.ICards>|null} [cardsList] OpGroup cardsList
         */

        /**
         * Constructs a new OpGroup.
         * @memberof mahjong_common
         * @classdesc Represents an OpGroup.
         * @implements IOpGroup
         * @constructor
         * @param {mahjong_common.IOpGroup=} [properties] Properties to set
         */
        function OpGroup(properties) {
            this.cardsList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OpGroup opCode.
         * @member {number|Long} opCode
         * @memberof mahjong_common.OpGroup
         * @instance
         */
        OpGroup.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OpGroup cardsList.
         * @member {Array.<mahjong_common.ICards>} cardsList
         * @memberof mahjong_common.OpGroup
         * @instance
         */
        OpGroup.prototype.cardsList = $util.emptyArray;

        /**
         * Creates a new OpGroup instance using the specified properties.
         * @function create
         * @memberof mahjong_common.OpGroup
         * @static
         * @param {mahjong_common.IOpGroup=} [properties] Properties to set
         * @returns {mahjong_common.OpGroup} OpGroup instance
         */
        OpGroup.create = function create(properties) {
            return new OpGroup(properties);
        };

        /**
         * Encodes the specified OpGroup message. Does not implicitly {@link mahjong_common.OpGroup.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.OpGroup
         * @static
         * @param {mahjong_common.IOpGroup} message OpGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OpGroup.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.opCode);
            if (message.cardsList != null && message.cardsList.length)
                for (var i = 0; i < message.cardsList.length; ++i)
                    $root.mahjong_common.Cards.encode(message.cardsList[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified OpGroup message, length delimited. Does not implicitly {@link mahjong_common.OpGroup.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.OpGroup
         * @static
         * @param {mahjong_common.IOpGroup} message OpGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OpGroup.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OpGroup message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.OpGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.OpGroup} OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OpGroup.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.OpGroup();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.opCode = reader.int64();
                    break;
                case 2:
                    if (!(message.cardsList && message.cardsList.length))
                        message.cardsList = [];
                    message.cardsList.push($root.mahjong_common.Cards.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OpGroup message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.OpGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.OpGroup} OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OpGroup.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OpGroup message.
         * @function verify
         * @memberof mahjong_common.OpGroup
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OpGroup.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                if (!$util.isInteger(message.opCode) && !(message.opCode && $util.isInteger(message.opCode.low) && $util.isInteger(message.opCode.high)))
                    return "opCode: integer|Long expected";
            if (message.cardsList != null && message.hasOwnProperty("cardsList")) {
                if (!Array.isArray(message.cardsList))
                    return "cardsList: array expected";
                for (var i = 0; i < message.cardsList.length; ++i) {
                    var error = $root.mahjong_common.Cards.verify(message.cardsList[i]);
                    if (error)
                        return "cardsList." + error;
                }
            }
            return null;
        };

        return OpGroup;
    })();

    mahjong_common.HuInfo = (function() {

        /**
         * Properties of a HuInfo.
         * @memberof mahjong_common
         * @interface IHuInfo
         * @property {number|null} [card] HuInfo card
         * @property {number|null} [huType] HuInfo huType
         * @property {number|null} [remain] HuInfo remain
         * @property {number|null} [totalFan] HuInfo totalFan
         * @property {number|null} [totalBei] HuInfo totalBei
         * @property {Array.<mahjong_common.IFanInfo>|null} [fanInfo] HuInfo fanInfo
         */

        /**
         * Constructs a new HuInfo.
         * @memberof mahjong_common
         * @classdesc Represents a HuInfo.
         * @implements IHuInfo
         * @constructor
         * @param {mahjong_common.IHuInfo=} [properties] Properties to set
         */
        function HuInfo(properties) {
            this.fanInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuInfo card.
         * @member {number} card
         * @memberof mahjong_common.HuInfo
         * @instance
         */
        HuInfo.prototype.card = 0;

        /**
         * HuInfo huType.
         * @member {number} huType
         * @memberof mahjong_common.HuInfo
         * @instance
         */
        HuInfo.prototype.huType = 0;

        /**
         * HuInfo remain.
         * @member {number} remain
         * @memberof mahjong_common.HuInfo
         * @instance
         */
        HuInfo.prototype.remain = 0;

        /**
         * HuInfo totalFan.
         * @member {number} totalFan
         * @memberof mahjong_common.HuInfo
         * @instance
         */
        HuInfo.prototype.totalFan = 0;

        /**
         * HuInfo totalBei.
         * @member {number} totalBei
         * @memberof mahjong_common.HuInfo
         * @instance
         */
        HuInfo.prototype.totalBei = 0;

        /**
         * HuInfo fanInfo.
         * @member {Array.<mahjong_common.IFanInfo>} fanInfo
         * @memberof mahjong_common.HuInfo
         * @instance
         */
        HuInfo.prototype.fanInfo = $util.emptyArray;

        /**
         * Creates a new HuInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.HuInfo
         * @static
         * @param {mahjong_common.IHuInfo=} [properties] Properties to set
         * @returns {mahjong_common.HuInfo} HuInfo instance
         */
        HuInfo.create = function create(properties) {
            return new HuInfo(properties);
        };

        /**
         * Encodes the specified HuInfo message. Does not implicitly {@link mahjong_common.HuInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.HuInfo
         * @static
         * @param {mahjong_common.IHuInfo} message HuInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.card);
            if (message.huType != null && message.hasOwnProperty("huType"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.huType);
            if (message.remain != null && message.hasOwnProperty("remain"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.remain);
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.totalFan);
            if (message.totalBei != null && message.hasOwnProperty("totalBei"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.totalBei);
            if (message.fanInfo != null && message.fanInfo.length)
                for (var i = 0; i < message.fanInfo.length; ++i)
                    $root.mahjong_common.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified HuInfo message, length delimited. Does not implicitly {@link mahjong_common.HuInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.HuInfo
         * @static
         * @param {mahjong_common.IHuInfo} message HuInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.HuInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.HuInfo} HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.HuInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.card = reader.int32();
                    break;
                case 2:
                    message.huType = reader.int32();
                    break;
                case 3:
                    message.remain = reader.int32();
                    break;
                case 4:
                    message.totalFan = reader.int32();
                    break;
                case 5:
                    message.totalBei = reader.int32();
                    break;
                case 6:
                    if (!(message.fanInfo && message.fanInfo.length))
                        message.fanInfo = [];
                    message.fanInfo.push($root.mahjong_common.FanInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.HuInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.HuInfo} HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuInfo message.
         * @function verify
         * @memberof mahjong_common.HuInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.huType != null && message.hasOwnProperty("huType"))
                if (!$util.isInteger(message.huType))
                    return "huType: integer expected";
            if (message.remain != null && message.hasOwnProperty("remain"))
                if (!$util.isInteger(message.remain))
                    return "remain: integer expected";
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                if (!$util.isInteger(message.totalFan))
                    return "totalFan: integer expected";
            if (message.totalBei != null && message.hasOwnProperty("totalBei"))
                if (!$util.isInteger(message.totalBei))
                    return "totalBei: integer expected";
            if (message.fanInfo != null && message.hasOwnProperty("fanInfo")) {
                if (!Array.isArray(message.fanInfo))
                    return "fanInfo: array expected";
                for (var i = 0; i < message.fanInfo.length; ++i) {
                    var error = $root.mahjong_common.FanInfo.verify(message.fanInfo[i]);
                    if (error)
                        return "fanInfo." + error;
                }
            }
            return null;
        };

        return HuInfo;
    })();

    mahjong_common.TingInfo = (function() {

        /**
         * Properties of a TingInfo.
         * @memberof mahjong_common
         * @interface ITingInfo
         * @property {number|null} [card] TingInfo card
         * @property {Array.<mahjong_common.IHuInfo>|null} [info] TingInfo info
         */

        /**
         * Constructs a new TingInfo.
         * @memberof mahjong_common
         * @classdesc Represents a TingInfo.
         * @implements ITingInfo
         * @constructor
         * @param {mahjong_common.ITingInfo=} [properties] Properties to set
         */
        function TingInfo(properties) {
            this.info = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TingInfo card.
         * @member {number} card
         * @memberof mahjong_common.TingInfo
         * @instance
         */
        TingInfo.prototype.card = 0;

        /**
         * TingInfo info.
         * @member {Array.<mahjong_common.IHuInfo>} info
         * @memberof mahjong_common.TingInfo
         * @instance
         */
        TingInfo.prototype.info = $util.emptyArray;

        /**
         * Creates a new TingInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.TingInfo
         * @static
         * @param {mahjong_common.ITingInfo=} [properties] Properties to set
         * @returns {mahjong_common.TingInfo} TingInfo instance
         */
        TingInfo.create = function create(properties) {
            return new TingInfo(properties);
        };

        /**
         * Encodes the specified TingInfo message. Does not implicitly {@link mahjong_common.TingInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.TingInfo
         * @static
         * @param {mahjong_common.ITingInfo} message TingInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TingInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.card);
            if (message.info != null && message.info.length)
                for (var i = 0; i < message.info.length; ++i)
                    $root.mahjong_common.HuInfo.encode(message.info[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TingInfo message, length delimited. Does not implicitly {@link mahjong_common.TingInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.TingInfo
         * @static
         * @param {mahjong_common.ITingInfo} message TingInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TingInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TingInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.TingInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.TingInfo} TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TingInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.TingInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.card = reader.int32();
                    break;
                case 2:
                    if (!(message.info && message.info.length))
                        message.info = [];
                    message.info.push($root.mahjong_common.HuInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TingInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.TingInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.TingInfo} TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TingInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TingInfo message.
         * @function verify
         * @memberof mahjong_common.TingInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TingInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.info != null && message.hasOwnProperty("info")) {
                if (!Array.isArray(message.info))
                    return "info: array expected";
                for (var i = 0; i < message.info.length; ++i) {
                    var error = $root.mahjong_common.HuInfo.verify(message.info[i]);
                    if (error)
                        return "info." + error;
                }
            }
            return null;
        };

        return TingInfo;
    })();

    mahjong_common.FanInfo = (function() {

        /**
         * Properties of a FanInfo.
         * @memberof mahjong_common
         * @interface IFanInfo
         * @property {number|null} [type] FanInfo type
         * @property {number|null} [fan] FanInfo fan
         * @property {number|null} [bei] FanInfo bei
         */

        /**
         * Constructs a new FanInfo.
         * @memberof mahjong_common
         * @classdesc Represents a FanInfo.
         * @implements IFanInfo
         * @constructor
         * @param {mahjong_common.IFanInfo=} [properties] Properties to set
         */
        function FanInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FanInfo type.
         * @member {number} type
         * @memberof mahjong_common.FanInfo
         * @instance
         */
        FanInfo.prototype.type = 0;

        /**
         * FanInfo fan.
         * @member {number} fan
         * @memberof mahjong_common.FanInfo
         * @instance
         */
        FanInfo.prototype.fan = 0;

        /**
         * FanInfo bei.
         * @member {number} bei
         * @memberof mahjong_common.FanInfo
         * @instance
         */
        FanInfo.prototype.bei = 0;

        /**
         * Creates a new FanInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.FanInfo
         * @static
         * @param {mahjong_common.IFanInfo=} [properties] Properties to set
         * @returns {mahjong_common.FanInfo} FanInfo instance
         */
        FanInfo.create = function create(properties) {
            return new FanInfo(properties);
        };

        /**
         * Encodes the specified FanInfo message. Does not implicitly {@link mahjong_common.FanInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.FanInfo
         * @static
         * @param {mahjong_common.IFanInfo} message FanInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.type != null && message.hasOwnProperty("type"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
            if (message.fan != null && message.hasOwnProperty("fan"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.fan);
            if (message.bei != null && message.hasOwnProperty("bei"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.bei);
            return writer;
        };

        /**
         * Encodes the specified FanInfo message, length delimited. Does not implicitly {@link mahjong_common.FanInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.FanInfo
         * @static
         * @param {mahjong_common.IFanInfo} message FanInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FanInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.FanInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.FanInfo} FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.FanInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.type = reader.int32();
                    break;
                case 2:
                    message.fan = reader.int32();
                    break;
                case 3:
                    message.bei = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FanInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.FanInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.FanInfo} FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FanInfo message.
         * @function verify
         * @memberof mahjong_common.FanInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FanInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.fan != null && message.hasOwnProperty("fan"))
                if (!$util.isInteger(message.fan))
                    return "fan: integer expected";
            if (message.bei != null && message.hasOwnProperty("bei"))
                if (!$util.isInteger(message.bei))
                    return "bei: integer expected";
            return null;
        };

        return FanInfo;
    })();

    mahjong_common.SettleInfo = (function() {

        /**
         * Properties of a SettleInfo.
         * @memberof mahjong_common
         * @interface ISettleInfo
         * @property {number|null} [fan] SettleInfo fan
         * @property {number|null} [bei] SettleInfo bei
         * @property {number|null} [bWin] SettleInfo bWin
         * @property {Array.<mahjong_common.IFanInfo>|null} [fanInfo] SettleInfo fanInfo
         * @property {number|Long|null} [turnExp] SettleInfo turnExp
         * @property {number|Long|null} [winMoney] SettleInfo winMoney
         * @property {number|Long|null} [turnMoney] SettleInfo turnMoney
         * @property {Array.<mahjong_common.ISettleMoney>|null} [moneyItemList] SettleInfo moneyItemList
         * @property {number|null} [isBroked] SettleInfo isBroked
         * @property {number|null} [isLessWin] SettleInfo isLessWin
         */

        /**
         * Constructs a new SettleInfo.
         * @memberof mahjong_common
         * @classdesc Represents a SettleInfo.
         * @implements ISettleInfo
         * @constructor
         * @param {mahjong_common.ISettleInfo=} [properties] Properties to set
         */
        function SettleInfo(properties) {
            this.fanInfo = [];
            this.moneyItemList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleInfo fan.
         * @member {number} fan
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.fan = 0;

        /**
         * SettleInfo bei.
         * @member {number} bei
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.bei = 0;

        /**
         * SettleInfo bWin.
         * @member {number} bWin
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.bWin = 0;

        /**
         * SettleInfo fanInfo.
         * @member {Array.<mahjong_common.IFanInfo>} fanInfo
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.fanInfo = $util.emptyArray;

        /**
         * SettleInfo turnExp.
         * @member {number|Long} turnExp
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.turnExp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleInfo winMoney.
         * @member {number|Long} winMoney
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.winMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleInfo turnMoney.
         * @member {number|Long} turnMoney
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.turnMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleInfo moneyItemList.
         * @member {Array.<mahjong_common.ISettleMoney>} moneyItemList
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.moneyItemList = $util.emptyArray;

        /**
         * SettleInfo isBroked.
         * @member {number} isBroked
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.isBroked = 0;

        /**
         * SettleInfo isLessWin.
         * @member {number} isLessWin
         * @memberof mahjong_common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.isLessWin = 0;

        /**
         * Creates a new SettleInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.SettleInfo
         * @static
         * @param {mahjong_common.ISettleInfo=} [properties] Properties to set
         * @returns {mahjong_common.SettleInfo} SettleInfo instance
         */
        SettleInfo.create = function create(properties) {
            return new SettleInfo(properties);
        };

        /**
         * Encodes the specified SettleInfo message. Does not implicitly {@link mahjong_common.SettleInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.SettleInfo
         * @static
         * @param {mahjong_common.ISettleInfo} message SettleInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.fan != null && message.hasOwnProperty("fan"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.fan);
            if (message.bei != null && message.hasOwnProperty("bei"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.bei);
            if (message.bWin != null && message.hasOwnProperty("bWin"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.bWin);
            if (message.fanInfo != null && message.fanInfo.length)
                for (var i = 0; i < message.fanInfo.length; ++i)
                    $root.mahjong_common.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.turnExp != null && message.hasOwnProperty("turnExp"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.turnExp);
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.winMoney);
            if (message.turnMoney != null && message.hasOwnProperty("turnMoney"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.turnMoney);
            if (message.moneyItemList != null && message.moneyItemList.length)
                for (var i = 0; i < message.moneyItemList.length; ++i)
                    $root.mahjong_common.SettleMoney.encode(message.moneyItemList[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.isBroked);
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.isLessWin);
            return writer;
        };

        /**
         * Encodes the specified SettleInfo message, length delimited. Does not implicitly {@link mahjong_common.SettleInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.SettleInfo
         * @static
         * @param {mahjong_common.ISettleInfo} message SettleInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.SettleInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.SettleInfo} SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.SettleInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.fan = reader.int32();
                    break;
                case 2:
                    message.bei = reader.int32();
                    break;
                case 3:
                    message.bWin = reader.int32();
                    break;
                case 4:
                    if (!(message.fanInfo && message.fanInfo.length))
                        message.fanInfo = [];
                    message.fanInfo.push($root.mahjong_common.FanInfo.decode(reader, reader.uint32()));
                    break;
                case 5:
                    message.turnExp = reader.int64();
                    break;
                case 6:
                    message.winMoney = reader.int64();
                    break;
                case 7:
                    message.turnMoney = reader.int64();
                    break;
                case 8:
                    if (!(message.moneyItemList && message.moneyItemList.length))
                        message.moneyItemList = [];
                    message.moneyItemList.push($root.mahjong_common.SettleMoney.decode(reader, reader.uint32()));
                    break;
                case 9:
                    message.isBroked = reader.int32();
                    break;
                case 10:
                    message.isLessWin = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.SettleInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.SettleInfo} SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleInfo message.
         * @function verify
         * @memberof mahjong_common.SettleInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.fan != null && message.hasOwnProperty("fan"))
                if (!$util.isInteger(message.fan))
                    return "fan: integer expected";
            if (message.bei != null && message.hasOwnProperty("bei"))
                if (!$util.isInteger(message.bei))
                    return "bei: integer expected";
            if (message.bWin != null && message.hasOwnProperty("bWin"))
                if (!$util.isInteger(message.bWin))
                    return "bWin: integer expected";
            if (message.fanInfo != null && message.hasOwnProperty("fanInfo")) {
                if (!Array.isArray(message.fanInfo))
                    return "fanInfo: array expected";
                for (var i = 0; i < message.fanInfo.length; ++i) {
                    var error = $root.mahjong_common.FanInfo.verify(message.fanInfo[i]);
                    if (error)
                        return "fanInfo." + error;
                }
            }
            if (message.turnExp != null && message.hasOwnProperty("turnExp"))
                if (!$util.isInteger(message.turnExp) && !(message.turnExp && $util.isInteger(message.turnExp.low) && $util.isInteger(message.turnExp.high)))
                    return "turnExp: integer|Long expected";
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                if (!$util.isInteger(message.winMoney) && !(message.winMoney && $util.isInteger(message.winMoney.low) && $util.isInteger(message.winMoney.high)))
                    return "winMoney: integer|Long expected";
            if (message.turnMoney != null && message.hasOwnProperty("turnMoney"))
                if (!$util.isInteger(message.turnMoney) && !(message.turnMoney && $util.isInteger(message.turnMoney.low) && $util.isInteger(message.turnMoney.high)))
                    return "turnMoney: integer|Long expected";
            if (message.moneyItemList != null && message.hasOwnProperty("moneyItemList")) {
                if (!Array.isArray(message.moneyItemList))
                    return "moneyItemList: array expected";
                for (var i = 0; i < message.moneyItemList.length; ++i) {
                    var error = $root.mahjong_common.SettleMoney.verify(message.moneyItemList[i]);
                    if (error)
                        return "moneyItemList." + error;
                }
            }
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                if (!$util.isInteger(message.isBroked))
                    return "isBroked: integer expected";
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                if (!$util.isInteger(message.isLessWin))
                    return "isLessWin: integer expected";
            return null;
        };

        return SettleInfo;
    })();

    mahjong_common.SettleMoney = (function() {

        /**
         * Properties of a SettleMoney.
         * @memberof mahjong_common
         * @interface ISettleMoney
         * @property {string|null} [name] SettleMoney name
         * @property {number|Long|null} [totalMoney] SettleMoney totalMoney
         * @property {Array.<number|Long>|null} [p2pMoney] SettleMoney p2pMoney
         * @property {number|null} [isShow] SettleMoney isShow
         */

        /**
         * Constructs a new SettleMoney.
         * @memberof mahjong_common
         * @classdesc Represents a SettleMoney.
         * @implements ISettleMoney
         * @constructor
         * @param {mahjong_common.ISettleMoney=} [properties] Properties to set
         */
        function SettleMoney(properties) {
            this.p2pMoney = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleMoney name.
         * @member {string} name
         * @memberof mahjong_common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.name = "";

        /**
         * SettleMoney totalMoney.
         * @member {number|Long} totalMoney
         * @memberof mahjong_common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.totalMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleMoney p2pMoney.
         * @member {Array.<number|Long>} p2pMoney
         * @memberof mahjong_common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.p2pMoney = $util.emptyArray;

        /**
         * SettleMoney isShow.
         * @member {number} isShow
         * @memberof mahjong_common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.isShow = 0;

        /**
         * Creates a new SettleMoney instance using the specified properties.
         * @function create
         * @memberof mahjong_common.SettleMoney
         * @static
         * @param {mahjong_common.ISettleMoney=} [properties] Properties to set
         * @returns {mahjong_common.SettleMoney} SettleMoney instance
         */
        SettleMoney.create = function create(properties) {
            return new SettleMoney(properties);
        };

        /**
         * Encodes the specified SettleMoney message. Does not implicitly {@link mahjong_common.SettleMoney.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.SettleMoney
         * @static
         * @param {mahjong_common.ISettleMoney} message SettleMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleMoney.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && message.hasOwnProperty("name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.totalMoney != null && message.hasOwnProperty("totalMoney"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.totalMoney);
            if (message.p2pMoney != null && message.p2pMoney.length)
                for (var i = 0; i < message.p2pMoney.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int64(message.p2pMoney[i]);
            if (message.isShow != null && message.hasOwnProperty("isShow"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.isShow);
            return writer;
        };

        /**
         * Encodes the specified SettleMoney message, length delimited. Does not implicitly {@link mahjong_common.SettleMoney.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.SettleMoney
         * @static
         * @param {mahjong_common.ISettleMoney} message SettleMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleMoney.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleMoney message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.SettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.SettleMoney} SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleMoney.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.SettleMoney();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.name = reader.string();
                    break;
                case 2:
                    message.totalMoney = reader.int64();
                    break;
                case 3:
                    if (!(message.p2pMoney && message.p2pMoney.length))
                        message.p2pMoney = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.p2pMoney.push(reader.int64());
                    } else
                        message.p2pMoney.push(reader.int64());
                    break;
                case 4:
                    message.isShow = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleMoney message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.SettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.SettleMoney} SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleMoney.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleMoney message.
         * @function verify
         * @memberof mahjong_common.SettleMoney
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleMoney.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.totalMoney != null && message.hasOwnProperty("totalMoney"))
                if (!$util.isInteger(message.totalMoney) && !(message.totalMoney && $util.isInteger(message.totalMoney.low) && $util.isInteger(message.totalMoney.high)))
                    return "totalMoney: integer|Long expected";
            if (message.p2pMoney != null && message.hasOwnProperty("p2pMoney")) {
                if (!Array.isArray(message.p2pMoney))
                    return "p2pMoney: array expected";
                for (var i = 0; i < message.p2pMoney.length; ++i)
                    if (!$util.isInteger(message.p2pMoney[i]) && !(message.p2pMoney[i] && $util.isInteger(message.p2pMoney[i].low) && $util.isInteger(message.p2pMoney[i].high)))
                        return "p2pMoney: integer|Long[] expected";
            }
            if (message.isShow != null && message.hasOwnProperty("isShow"))
                if (!$util.isInteger(message.isShow))
                    return "isShow: integer expected";
            return null;
        };

        return SettleMoney;
    })();

    mahjong_common.ChiPengGangGroup = (function() {

        /**
         * Properties of a ChiPengGangGroup.
         * @memberof mahjong_common
         * @interface IChiPengGangGroup
         * @property {number|Long|null} [opCode] ChiPengGangGroup opCode
         * @property {Array.<number>|null} [cards] ChiPengGangGroup cards
         * @property {string|null} [extern] ChiPengGangGroup extern
         */

        /**
         * Constructs a new ChiPengGangGroup.
         * @memberof mahjong_common
         * @classdesc Represents a ChiPengGangGroup.
         * @implements IChiPengGangGroup
         * @constructor
         * @param {mahjong_common.IChiPengGangGroup=} [properties] Properties to set
         */
        function ChiPengGangGroup(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChiPengGangGroup opCode.
         * @member {number|Long} opCode
         * @memberof mahjong_common.ChiPengGangGroup
         * @instance
         */
        ChiPengGangGroup.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChiPengGangGroup cards.
         * @member {Array.<number>} cards
         * @memberof mahjong_common.ChiPengGangGroup
         * @instance
         */
        ChiPengGangGroup.prototype.cards = $util.emptyArray;

        /**
         * ChiPengGangGroup extern.
         * @member {string} extern
         * @memberof mahjong_common.ChiPengGangGroup
         * @instance
         */
        ChiPengGangGroup.prototype.extern = "";

        /**
         * Creates a new ChiPengGangGroup instance using the specified properties.
         * @function create
         * @memberof mahjong_common.ChiPengGangGroup
         * @static
         * @param {mahjong_common.IChiPengGangGroup=} [properties] Properties to set
         * @returns {mahjong_common.ChiPengGangGroup} ChiPengGangGroup instance
         */
        ChiPengGangGroup.create = function create(properties) {
            return new ChiPengGangGroup(properties);
        };

        /**
         * Encodes the specified ChiPengGangGroup message. Does not implicitly {@link mahjong_common.ChiPengGangGroup.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.ChiPengGangGroup
         * @static
         * @param {mahjong_common.IChiPengGangGroup} message ChiPengGangGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChiPengGangGroup.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.opCode);
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.cards[i]);
            if (message.extern != null && message.hasOwnProperty("extern"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.extern);
            return writer;
        };

        /**
         * Encodes the specified ChiPengGangGroup message, length delimited. Does not implicitly {@link mahjong_common.ChiPengGangGroup.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.ChiPengGangGroup
         * @static
         * @param {mahjong_common.IChiPengGangGroup} message ChiPengGangGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChiPengGangGroup.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChiPengGangGroup message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.ChiPengGangGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.ChiPengGangGroup} ChiPengGangGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChiPengGangGroup.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.ChiPengGangGroup();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.opCode = reader.int64();
                    break;
                case 2:
                    if (!(message.cards && message.cards.length))
                        message.cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cards.push(reader.int32());
                    } else
                        message.cards.push(reader.int32());
                    break;
                case 3:
                    message.extern = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChiPengGangGroup message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.ChiPengGangGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.ChiPengGangGroup} ChiPengGangGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChiPengGangGroup.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChiPengGangGroup message.
         * @function verify
         * @memberof mahjong_common.ChiPengGangGroup
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChiPengGangGroup.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                if (!$util.isInteger(message.opCode) && !(message.opCode && $util.isInteger(message.opCode.low) && $util.isInteger(message.opCode.high)))
                    return "opCode: integer|Long expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.extern != null && message.hasOwnProperty("extern"))
                if (!$util.isString(message.extern))
                    return "extern: string expected";
            return null;
        };

        return ChiPengGangGroup;
    })();

    mahjong_common.PlayerInfo = (function() {

        /**
         * Properties of a PlayerInfo.
         * @memberof mahjong_common
         * @interface IPlayerInfo
         * @property {number|null} [seatId] PlayerInfo seatId
         * @property {number|Long|null} [userId] PlayerInfo userId
         * @property {number|null} [isReady] PlayerInfo isReady
         * @property {number|null} [isAi] PlayerInfo isAi
         * @property {number|null} [tingOpcode] PlayerInfo tingOpcode
         * @property {number|null} [tryTingOpcode] PlayerInfo tryTingOpcode
         * @property {number|null} [isOnline] PlayerInfo isOnline
         * @property {string|null} [userInfo] PlayerInfo userInfo
         * @property {number|Long|null} [money] PlayerInfo money
         * @property {number|null} [cardCount] PlayerInfo cardCount
         * @property {Array.<number>|null} [handCards] PlayerInfo handCards
         * @property {Array.<mahjong_common.IChiPengGangGroup>|null} [groups] PlayerInfo groups
         * @property {Array.<mahjong_common.ICard>|null} [outCards] PlayerInfo outCards
         * @property {mahjong_common.ISettleInfo|null} [settle] PlayerInfo settle
         * @property {number|Long|null} [exp] PlayerInfo exp
         * @property {number|null} [status] PlayerInfo status
         * @property {number|null} [totalFan] PlayerInfo totalFan
         * @property {number|null} [totalBei] PlayerInfo totalBei
         * @property {number|null} [outLaizi] PlayerInfo outLaizi
         * @property {number|null} [hadLaizi] PlayerInfo hadLaizi
         */

        /**
         * Constructs a new PlayerInfo.
         * @memberof mahjong_common
         * @classdesc Represents a PlayerInfo.
         * @implements IPlayerInfo
         * @constructor
         * @param {mahjong_common.IPlayerInfo=} [properties] Properties to set
         */
        function PlayerInfo(properties) {
            this.handCards = [];
            this.groups = [];
            this.outCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerInfo seatId.
         * @member {number} seatId
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.seatId = 0;

        /**
         * PlayerInfo userId.
         * @member {number|Long} userId
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerInfo isReady.
         * @member {number} isReady
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.isReady = 0;

        /**
         * PlayerInfo isAi.
         * @member {number} isAi
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.isAi = 0;

        /**
         * PlayerInfo tingOpcode.
         * @member {number} tingOpcode
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.tingOpcode = 0;

        /**
         * PlayerInfo tryTingOpcode.
         * @member {number} tryTingOpcode
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.tryTingOpcode = 0;

        /**
         * PlayerInfo isOnline.
         * @member {number} isOnline
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.isOnline = 0;

        /**
         * PlayerInfo userInfo.
         * @member {string} userInfo
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.userInfo = "";

        /**
         * PlayerInfo money.
         * @member {number|Long} money
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerInfo cardCount.
         * @member {number} cardCount
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.cardCount = 0;

        /**
         * PlayerInfo handCards.
         * @member {Array.<number>} handCards
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.handCards = $util.emptyArray;

        /**
         * PlayerInfo groups.
         * @member {Array.<mahjong_common.IChiPengGangGroup>} groups
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.groups = $util.emptyArray;

        /**
         * PlayerInfo outCards.
         * @member {Array.<mahjong_common.ICard>} outCards
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.outCards = $util.emptyArray;

        /**
         * PlayerInfo settle.
         * @member {mahjong_common.ISettleInfo|null|undefined} settle
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.settle = null;

        /**
         * PlayerInfo exp.
         * @member {number|Long} exp
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.exp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerInfo status.
         * @member {number} status
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.status = 0;

        /**
         * PlayerInfo totalFan.
         * @member {number} totalFan
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.totalFan = 0;

        /**
         * PlayerInfo totalBei.
         * @member {number} totalBei
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.totalBei = 0;

        /**
         * PlayerInfo outLaizi.
         * @member {number} outLaizi
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.outLaizi = 0;

        /**
         * PlayerInfo hadLaizi.
         * @member {number} hadLaizi
         * @memberof mahjong_common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.hadLaizi = 0;

        /**
         * Creates a new PlayerInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.PlayerInfo
         * @static
         * @param {mahjong_common.IPlayerInfo=} [properties] Properties to set
         * @returns {mahjong_common.PlayerInfo} PlayerInfo instance
         */
        PlayerInfo.create = function create(properties) {
            return new PlayerInfo(properties);
        };

        /**
         * Encodes the specified PlayerInfo message. Does not implicitly {@link mahjong_common.PlayerInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.PlayerInfo
         * @static
         * @param {mahjong_common.IPlayerInfo} message PlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.isReady != null && message.hasOwnProperty("isReady"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.isReady);
            if (message.isAi != null && message.hasOwnProperty("isAi"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.isAi);
            if (message.tingOpcode != null && message.hasOwnProperty("tingOpcode"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.tingOpcode);
            if (message.tryTingOpcode != null && message.hasOwnProperty("tryTingOpcode"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.tryTingOpcode);
            if (message.isOnline != null && message.hasOwnProperty("isOnline"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.isOnline);
            if (message.userInfo != null && message.hasOwnProperty("userInfo"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.userInfo);
            if (message.money != null && message.hasOwnProperty("money"))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.money);
            if (message.cardCount != null && message.hasOwnProperty("cardCount"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.cardCount);
            if (message.handCards != null && message.handCards.length)
                for (var i = 0; i < message.handCards.length; ++i)
                    writer.uint32(/* id 11, wireType 0 =*/88).int32(message.handCards[i]);
            if (message.groups != null && message.groups.length)
                for (var i = 0; i < message.groups.length; ++i)
                    $root.mahjong_common.ChiPengGangGroup.encode(message.groups[i], writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.outCards != null && message.outCards.length)
                for (var i = 0; i < message.outCards.length; ++i)
                    $root.mahjong_common.Card.encode(message.outCards[i], writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
            if (message.settle != null && message.hasOwnProperty("settle"))
                $root.mahjong_common.SettleInfo.encode(message.settle, writer.uint32(/* id 14, wireType 2 =*/114).fork()).ldelim();
            if (message.exp != null && message.hasOwnProperty("exp"))
                writer.uint32(/* id 15, wireType 0 =*/120).int64(message.exp);
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 16, wireType 0 =*/128).int32(message.status);
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                writer.uint32(/* id 17, wireType 0 =*/136).int32(message.totalFan);
            if (message.totalBei != null && message.hasOwnProperty("totalBei"))
                writer.uint32(/* id 18, wireType 0 =*/144).int32(message.totalBei);
            if (message.outLaizi != null && message.hasOwnProperty("outLaizi"))
                writer.uint32(/* id 19, wireType 0 =*/152).int32(message.outLaizi);
            if (message.hadLaizi != null && message.hasOwnProperty("hadLaizi"))
                writer.uint32(/* id 20, wireType 0 =*/160).int32(message.hadLaizi);
            return writer;
        };

        /**
         * Encodes the specified PlayerInfo message, length delimited. Does not implicitly {@link mahjong_common.PlayerInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.PlayerInfo
         * @static
         * @param {mahjong_common.IPlayerInfo} message PlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.PlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.PlayerInfo} PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.PlayerInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.isReady = reader.int32();
                    break;
                case 4:
                    message.isAi = reader.int32();
                    break;
                case 5:
                    message.tingOpcode = reader.int32();
                    break;
                case 6:
                    message.tryTingOpcode = reader.int32();
                    break;
                case 7:
                    message.isOnline = reader.int32();
                    break;
                case 8:
                    message.userInfo = reader.string();
                    break;
                case 9:
                    message.money = reader.int64();
                    break;
                case 10:
                    message.cardCount = reader.int32();
                    break;
                case 11:
                    if (!(message.handCards && message.handCards.length))
                        message.handCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.handCards.push(reader.int32());
                    } else
                        message.handCards.push(reader.int32());
                    break;
                case 12:
                    if (!(message.groups && message.groups.length))
                        message.groups = [];
                    message.groups.push($root.mahjong_common.ChiPengGangGroup.decode(reader, reader.uint32()));
                    break;
                case 13:
                    if (!(message.outCards && message.outCards.length))
                        message.outCards = [];
                    message.outCards.push($root.mahjong_common.Card.decode(reader, reader.uint32()));
                    break;
                case 14:
                    message.settle = $root.mahjong_common.SettleInfo.decode(reader, reader.uint32());
                    break;
                case 15:
                    message.exp = reader.int64();
                    break;
                case 16:
                    message.status = reader.int32();
                    break;
                case 17:
                    message.totalFan = reader.int32();
                    break;
                case 18:
                    message.totalBei = reader.int32();
                    break;
                case 19:
                    message.outLaizi = reader.int32();
                    break;
                case 20:
                    message.hadLaizi = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.PlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.PlayerInfo} PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerInfo message.
         * @function verify
         * @memberof mahjong_common.PlayerInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.isReady != null && message.hasOwnProperty("isReady"))
                if (!$util.isInteger(message.isReady))
                    return "isReady: integer expected";
            if (message.isAi != null && message.hasOwnProperty("isAi"))
                if (!$util.isInteger(message.isAi))
                    return "isAi: integer expected";
            if (message.tingOpcode != null && message.hasOwnProperty("tingOpcode"))
                if (!$util.isInteger(message.tingOpcode))
                    return "tingOpcode: integer expected";
            if (message.tryTingOpcode != null && message.hasOwnProperty("tryTingOpcode"))
                if (!$util.isInteger(message.tryTingOpcode))
                    return "tryTingOpcode: integer expected";
            if (message.isOnline != null && message.hasOwnProperty("isOnline"))
                if (!$util.isInteger(message.isOnline))
                    return "isOnline: integer expected";
            if (message.userInfo != null && message.hasOwnProperty("userInfo"))
                if (!$util.isString(message.userInfo))
                    return "userInfo: string expected";
            if (message.money != null && message.hasOwnProperty("money"))
                if (!$util.isInteger(message.money) && !(message.money && $util.isInteger(message.money.low) && $util.isInteger(message.money.high)))
                    return "money: integer|Long expected";
            if (message.cardCount != null && message.hasOwnProperty("cardCount"))
                if (!$util.isInteger(message.cardCount))
                    return "cardCount: integer expected";
            if (message.handCards != null && message.hasOwnProperty("handCards")) {
                if (!Array.isArray(message.handCards))
                    return "handCards: array expected";
                for (var i = 0; i < message.handCards.length; ++i)
                    if (!$util.isInteger(message.handCards[i]))
                        return "handCards: integer[] expected";
            }
            if (message.groups != null && message.hasOwnProperty("groups")) {
                if (!Array.isArray(message.groups))
                    return "groups: array expected";
                for (var i = 0; i < message.groups.length; ++i) {
                    var error = $root.mahjong_common.ChiPengGangGroup.verify(message.groups[i]);
                    if (error)
                        return "groups." + error;
                }
            }
            if (message.outCards != null && message.hasOwnProperty("outCards")) {
                if (!Array.isArray(message.outCards))
                    return "outCards: array expected";
                for (var i = 0; i < message.outCards.length; ++i) {
                    var error = $root.mahjong_common.Card.verify(message.outCards[i]);
                    if (error)
                        return "outCards." + error;
                }
            }
            if (message.settle != null && message.hasOwnProperty("settle")) {
                var error = $root.mahjong_common.SettleInfo.verify(message.settle);
                if (error)
                    return "settle." + error;
            }
            if (message.exp != null && message.hasOwnProperty("exp"))
                if (!$util.isInteger(message.exp) && !(message.exp && $util.isInteger(message.exp.low) && $util.isInteger(message.exp.high)))
                    return "exp: integer|Long expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                if (!$util.isInteger(message.totalFan))
                    return "totalFan: integer expected";
            if (message.totalBei != null && message.hasOwnProperty("totalBei"))
                if (!$util.isInteger(message.totalBei))
                    return "totalBei: integer expected";
            if (message.outLaizi != null && message.hasOwnProperty("outLaizi"))
                if (!$util.isInteger(message.outLaizi))
                    return "outLaizi: integer expected";
            if (message.hadLaizi != null && message.hasOwnProperty("hadLaizi"))
                if (!$util.isInteger(message.hadLaizi))
                    return "hadLaizi: integer expected";
            return null;
        };

        return PlayerInfo;
    })();

    mahjong_common.TimerInfo = (function() {

        /**
         * Properties of a TimerInfo.
         * @memberof mahjong_common
         * @interface ITimerInfo
         * @property {number|null} [timerId] TimerInfo timerId
         * @property {number|null} [timeout] TimerInfo timeout
         */

        /**
         * Constructs a new TimerInfo.
         * @memberof mahjong_common
         * @classdesc Represents a TimerInfo.
         * @implements ITimerInfo
         * @constructor
         * @param {mahjong_common.ITimerInfo=} [properties] Properties to set
         */
        function TimerInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TimerInfo timerId.
         * @member {number} timerId
         * @memberof mahjong_common.TimerInfo
         * @instance
         */
        TimerInfo.prototype.timerId = 0;

        /**
         * TimerInfo timeout.
         * @member {number} timeout
         * @memberof mahjong_common.TimerInfo
         * @instance
         */
        TimerInfo.prototype.timeout = 0;

        /**
         * Creates a new TimerInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.TimerInfo
         * @static
         * @param {mahjong_common.ITimerInfo=} [properties] Properties to set
         * @returns {mahjong_common.TimerInfo} TimerInfo instance
         */
        TimerInfo.create = function create(properties) {
            return new TimerInfo(properties);
        };

        /**
         * Encodes the specified TimerInfo message. Does not implicitly {@link mahjong_common.TimerInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.TimerInfo
         * @static
         * @param {mahjong_common.ITimerInfo} message TimerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TimerInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.timerId != null && message.hasOwnProperty("timerId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.timerId);
            if (message.timeout != null && message.hasOwnProperty("timeout"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.timeout);
            return writer;
        };

        /**
         * Encodes the specified TimerInfo message, length delimited. Does not implicitly {@link mahjong_common.TimerInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.TimerInfo
         * @static
         * @param {mahjong_common.ITimerInfo} message TimerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TimerInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TimerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.TimerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.TimerInfo} TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TimerInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.TimerInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.timerId = reader.int32();
                    break;
                case 2:
                    message.timeout = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TimerInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.TimerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.TimerInfo} TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TimerInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TimerInfo message.
         * @function verify
         * @memberof mahjong_common.TimerInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TimerInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.timerId != null && message.hasOwnProperty("timerId"))
                if (!$util.isInteger(message.timerId))
                    return "timerId: integer expected";
            if (message.timeout != null && message.hasOwnProperty("timeout"))
                if (!$util.isInteger(message.timeout))
                    return "timeout: integer expected";
            return null;
        };

        return TimerInfo;
    })();

    mahjong_common.RoomInfo = (function() {

        /**
         * Properties of a RoomInfo.
         * @memberof mahjong_common
         * @interface IRoomInfo
         * @property {number|Long|null} [tai] RoomInfo tai
         * @property {number|Long|null} [di] RoomInfo di
         * @property {number|null} [bankSeatId] RoomInfo bankSeatId
         * @property {number|null} [dice1] RoomInfo dice1
         * @property {number|null} [dice2] RoomInfo dice2
         * @property {number|null} [remainCardCount] RoomInfo remainCardCount
         * @property {number|null} [roomLevel] RoomInfo roomLevel
         * @property {Array.<mahjong_common.ITimerInfo>|null} [timerInfoList] RoomInfo timerInfoList
         * @property {number|null} [gangUserNum] RoomInfo gangUserNum
         * @property {number|null} [gangNum] RoomInfo gangNum
         * @property {number|null} [isHuang] RoomInfo isHuang
         * @property {string|null} [extendInfo] RoomInfo extendInfo
         */

        /**
         * Constructs a new RoomInfo.
         * @memberof mahjong_common
         * @classdesc Represents a RoomInfo.
         * @implements IRoomInfo
         * @constructor
         * @param {mahjong_common.IRoomInfo=} [properties] Properties to set
         */
        function RoomInfo(properties) {
            this.timerInfoList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RoomInfo tai.
         * @member {number|Long} tai
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.tai = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RoomInfo di.
         * @member {number|Long} di
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.di = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RoomInfo bankSeatId.
         * @member {number} bankSeatId
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.bankSeatId = 0;

        /**
         * RoomInfo dice1.
         * @member {number} dice1
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.dice1 = 0;

        /**
         * RoomInfo dice2.
         * @member {number} dice2
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.dice2 = 0;

        /**
         * RoomInfo remainCardCount.
         * @member {number} remainCardCount
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.remainCardCount = 0;

        /**
         * RoomInfo roomLevel.
         * @member {number} roomLevel
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.roomLevel = 0;

        /**
         * RoomInfo timerInfoList.
         * @member {Array.<mahjong_common.ITimerInfo>} timerInfoList
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.timerInfoList = $util.emptyArray;

        /**
         * RoomInfo gangUserNum.
         * @member {number} gangUserNum
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.gangUserNum = 0;

        /**
         * RoomInfo gangNum.
         * @member {number} gangNum
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.gangNum = 0;

        /**
         * RoomInfo isHuang.
         * @member {number} isHuang
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.isHuang = 0;

        /**
         * RoomInfo extendInfo.
         * @member {string} extendInfo
         * @memberof mahjong_common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.extendInfo = "";

        /**
         * Creates a new RoomInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.RoomInfo
         * @static
         * @param {mahjong_common.IRoomInfo=} [properties] Properties to set
         * @returns {mahjong_common.RoomInfo} RoomInfo instance
         */
        RoomInfo.create = function create(properties) {
            return new RoomInfo(properties);
        };

        /**
         * Encodes the specified RoomInfo message. Does not implicitly {@link mahjong_common.RoomInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.RoomInfo
         * @static
         * @param {mahjong_common.IRoomInfo} message RoomInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.tai != null && message.hasOwnProperty("tai"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.tai);
            if (message.di != null && message.hasOwnProperty("di"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.di);
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.bankSeatId);
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.dice1);
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.dice2);
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.remainCardCount);
            if (message.roomLevel != null && message.hasOwnProperty("roomLevel"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.roomLevel);
            if (message.timerInfoList != null && message.timerInfoList.length)
                for (var i = 0; i < message.timerInfoList.length; ++i)
                    $root.mahjong_common.TimerInfo.encode(message.timerInfoList[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.gangUserNum != null && message.hasOwnProperty("gangUserNum"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.gangUserNum);
            if (message.gangNum != null && message.hasOwnProperty("gangNum"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.gangNum);
            if (message.isHuang != null && message.hasOwnProperty("isHuang"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.isHuang);
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.extendInfo);
            return writer;
        };

        /**
         * Encodes the specified RoomInfo message, length delimited. Does not implicitly {@link mahjong_common.RoomInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.RoomInfo
         * @static
         * @param {mahjong_common.IRoomInfo} message RoomInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RoomInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.RoomInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.RoomInfo} RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.RoomInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.tai = reader.int64();
                    break;
                case 2:
                    message.di = reader.int64();
                    break;
                case 3:
                    message.bankSeatId = reader.int32();
                    break;
                case 4:
                    message.dice1 = reader.int32();
                    break;
                case 5:
                    message.dice2 = reader.int32();
                    break;
                case 6:
                    message.remainCardCount = reader.int32();
                    break;
                case 7:
                    message.roomLevel = reader.int32();
                    break;
                case 8:
                    if (!(message.timerInfoList && message.timerInfoList.length))
                        message.timerInfoList = [];
                    message.timerInfoList.push($root.mahjong_common.TimerInfo.decode(reader, reader.uint32()));
                    break;
                case 9:
                    message.gangUserNum = reader.int32();
                    break;
                case 10:
                    message.gangNum = reader.int32();
                    break;
                case 11:
                    message.isHuang = reader.int32();
                    break;
                case 12:
                    message.extendInfo = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RoomInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.RoomInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.RoomInfo} RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RoomInfo message.
         * @function verify
         * @memberof mahjong_common.RoomInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RoomInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.tai != null && message.hasOwnProperty("tai"))
                if (!$util.isInteger(message.tai) && !(message.tai && $util.isInteger(message.tai.low) && $util.isInteger(message.tai.high)))
                    return "tai: integer|Long expected";
            if (message.di != null && message.hasOwnProperty("di"))
                if (!$util.isInteger(message.di) && !(message.di && $util.isInteger(message.di.low) && $util.isInteger(message.di.high)))
                    return "di: integer|Long expected";
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                if (!$util.isInteger(message.bankSeatId))
                    return "bankSeatId: integer expected";
            if (message.dice1 != null && message.hasOwnProperty("dice1"))
                if (!$util.isInteger(message.dice1))
                    return "dice1: integer expected";
            if (message.dice2 != null && message.hasOwnProperty("dice2"))
                if (!$util.isInteger(message.dice2))
                    return "dice2: integer expected";
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                if (!$util.isInteger(message.remainCardCount))
                    return "remainCardCount: integer expected";
            if (message.roomLevel != null && message.hasOwnProperty("roomLevel"))
                if (!$util.isInteger(message.roomLevel))
                    return "roomLevel: integer expected";
            if (message.timerInfoList != null && message.hasOwnProperty("timerInfoList")) {
                if (!Array.isArray(message.timerInfoList))
                    return "timerInfoList: array expected";
                for (var i = 0; i < message.timerInfoList.length; ++i) {
                    var error = $root.mahjong_common.TimerInfo.verify(message.timerInfoList[i]);
                    if (error)
                        return "timerInfoList." + error;
                }
            }
            if (message.gangUserNum != null && message.hasOwnProperty("gangUserNum"))
                if (!$util.isInteger(message.gangUserNum))
                    return "gangUserNum: integer expected";
            if (message.gangNum != null && message.hasOwnProperty("gangNum"))
                if (!$util.isInteger(message.gangNum))
                    return "gangNum: integer expected";
            if (message.isHuang != null && message.hasOwnProperty("isHuang"))
                if (!$util.isInteger(message.isHuang))
                    return "isHuang: integer expected";
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            return null;
        };

        return RoomInfo;
    })();

    mahjong_common.OnceSettleMoney = (function() {

        /**
         * Properties of an OnceSettleMoney.
         * @memberof mahjong_common
         * @interface IOnceSettleMoney
         * @property {number|null} [seatId] OnceSettleMoney seatId
         * @property {number|Long|null} [userId] OnceSettleMoney userId
         * @property {number|Long|null} [money] OnceSettleMoney money
         * @property {number|Long|null} [winMoney] OnceSettleMoney winMoney
         * @property {Array.<number|Long>|null} [p2pMoney] OnceSettleMoney p2pMoney
         * @property {number|null} [isBroked] OnceSettleMoney isBroked
         * @property {number|null} [isLessWin] OnceSettleMoney isLessWin
         * @property {number|null} [fan] OnceSettleMoney fan
         * @property {number|null} [bei] OnceSettleMoney bei
         * @property {Array.<mahjong_common.IFanInfo>|null} [fanInfo] OnceSettleMoney fanInfo
         * @property {string|null} [name] OnceSettleMoney name
         */

        /**
         * Constructs a new OnceSettleMoney.
         * @memberof mahjong_common
         * @classdesc Represents an OnceSettleMoney.
         * @implements IOnceSettleMoney
         * @constructor
         * @param {mahjong_common.IOnceSettleMoney=} [properties] Properties to set
         */
        function OnceSettleMoney(properties) {
            this.p2pMoney = [];
            this.fanInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OnceSettleMoney seatId.
         * @member {number} seatId
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.seatId = 0;

        /**
         * OnceSettleMoney userId.
         * @member {number|Long} userId
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OnceSettleMoney money.
         * @member {number|Long} money
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OnceSettleMoney winMoney.
         * @member {number|Long} winMoney
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.winMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OnceSettleMoney p2pMoney.
         * @member {Array.<number|Long>} p2pMoney
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.p2pMoney = $util.emptyArray;

        /**
         * OnceSettleMoney isBroked.
         * @member {number} isBroked
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.isBroked = 0;

        /**
         * OnceSettleMoney isLessWin.
         * @member {number} isLessWin
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.isLessWin = 0;

        /**
         * OnceSettleMoney fan.
         * @member {number} fan
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.fan = 0;

        /**
         * OnceSettleMoney bei.
         * @member {number} bei
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.bei = 0;

        /**
         * OnceSettleMoney fanInfo.
         * @member {Array.<mahjong_common.IFanInfo>} fanInfo
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.fanInfo = $util.emptyArray;

        /**
         * OnceSettleMoney name.
         * @member {string} name
         * @memberof mahjong_common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.name = "";

        /**
         * Creates a new OnceSettleMoney instance using the specified properties.
         * @function create
         * @memberof mahjong_common.OnceSettleMoney
         * @static
         * @param {mahjong_common.IOnceSettleMoney=} [properties] Properties to set
         * @returns {mahjong_common.OnceSettleMoney} OnceSettleMoney instance
         */
        OnceSettleMoney.create = function create(properties) {
            return new OnceSettleMoney(properties);
        };

        /**
         * Encodes the specified OnceSettleMoney message. Does not implicitly {@link mahjong_common.OnceSettleMoney.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.OnceSettleMoney
         * @static
         * @param {mahjong_common.IOnceSettleMoney} message OnceSettleMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OnceSettleMoney.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.money != null && message.hasOwnProperty("money"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.money);
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.winMoney);
            if (message.p2pMoney != null && message.p2pMoney.length)
                for (var i = 0; i < message.p2pMoney.length; ++i)
                    writer.uint32(/* id 5, wireType 0 =*/40).int64(message.p2pMoney[i]);
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.isBroked);
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.isLessWin);
            if (message.fan != null && message.hasOwnProperty("fan"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.fan);
            if (message.bei != null && message.hasOwnProperty("bei"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.bei);
            if (message.fanInfo != null && message.fanInfo.length)
                for (var i = 0; i < message.fanInfo.length; ++i)
                    $root.mahjong_common.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
            if (message.name != null && message.hasOwnProperty("name"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.name);
            return writer;
        };

        /**
         * Encodes the specified OnceSettleMoney message, length delimited. Does not implicitly {@link mahjong_common.OnceSettleMoney.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.OnceSettleMoney
         * @static
         * @param {mahjong_common.IOnceSettleMoney} message OnceSettleMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OnceSettleMoney.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.OnceSettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.OnceSettleMoney} OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OnceSettleMoney.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.OnceSettleMoney();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.money = reader.int64();
                    break;
                case 4:
                    message.winMoney = reader.int64();
                    break;
                case 5:
                    if (!(message.p2pMoney && message.p2pMoney.length))
                        message.p2pMoney = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.p2pMoney.push(reader.int64());
                    } else
                        message.p2pMoney.push(reader.int64());
                    break;
                case 6:
                    message.isBroked = reader.int32();
                    break;
                case 7:
                    message.isLessWin = reader.int32();
                    break;
                case 8:
                    message.fan = reader.int32();
                    break;
                case 9:
                    message.bei = reader.int32();
                    break;
                case 10:
                    if (!(message.fanInfo && message.fanInfo.length))
                        message.fanInfo = [];
                    message.fanInfo.push($root.mahjong_common.FanInfo.decode(reader, reader.uint32()));
                    break;
                case 11:
                    message.name = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.OnceSettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.OnceSettleMoney} OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OnceSettleMoney.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OnceSettleMoney message.
         * @function verify
         * @memberof mahjong_common.OnceSettleMoney
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OnceSettleMoney.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.money != null && message.hasOwnProperty("money"))
                if (!$util.isInteger(message.money) && !(message.money && $util.isInteger(message.money.low) && $util.isInteger(message.money.high)))
                    return "money: integer|Long expected";
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                if (!$util.isInteger(message.winMoney) && !(message.winMoney && $util.isInteger(message.winMoney.low) && $util.isInteger(message.winMoney.high)))
                    return "winMoney: integer|Long expected";
            if (message.p2pMoney != null && message.hasOwnProperty("p2pMoney")) {
                if (!Array.isArray(message.p2pMoney))
                    return "p2pMoney: array expected";
                for (var i = 0; i < message.p2pMoney.length; ++i)
                    if (!$util.isInteger(message.p2pMoney[i]) && !(message.p2pMoney[i] && $util.isInteger(message.p2pMoney[i].low) && $util.isInteger(message.p2pMoney[i].high)))
                        return "p2pMoney: integer|Long[] expected";
            }
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                if (!$util.isInteger(message.isBroked))
                    return "isBroked: integer expected";
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                if (!$util.isInteger(message.isLessWin))
                    return "isLessWin: integer expected";
            if (message.fan != null && message.hasOwnProperty("fan"))
                if (!$util.isInteger(message.fan))
                    return "fan: integer expected";
            if (message.bei != null && message.hasOwnProperty("bei"))
                if (!$util.isInteger(message.bei))
                    return "bei: integer expected";
            if (message.fanInfo != null && message.hasOwnProperty("fanInfo")) {
                if (!Array.isArray(message.fanInfo))
                    return "fanInfo: array expected";
                for (var i = 0; i < message.fanInfo.length; ++i) {
                    var error = $root.mahjong_common.FanInfo.verify(message.fanInfo[i]);
                    if (error)
                        return "fanInfo." + error;
                }
            }
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            return null;
        };

        return OnceSettleMoney;
    })();

    mahjong_common.PlayerStatus = (function() {

        /**
         * Properties of a PlayerStatus.
         * @memberof mahjong_common
         * @interface IPlayerStatus
         * @property {number|null} [seatId] PlayerStatus seatId
         * @property {number|Long|null} [userId] PlayerStatus userId
         * @property {number|null} [status] PlayerStatus status
         * @property {number|Long|null} [income] PlayerStatus income
         * @property {number|null} [isBankrupt] PlayerStatus isBankrupt
         * @property {number|Long|null} [money] PlayerStatus money
         * @property {Array.<number>|null} [handCards] PlayerStatus handCards
         * @property {Array.<mahjong_common.IChiPengGangGroup>|null} [groups] PlayerStatus groups
         * @property {number|null} [isExit] PlayerStatus isExit
         * @property {number|null} [optType] PlayerStatus optType
         */

        /**
         * Constructs a new PlayerStatus.
         * @memberof mahjong_common
         * @classdesc Represents a PlayerStatus.
         * @implements IPlayerStatus
         * @constructor
         * @param {mahjong_common.IPlayerStatus=} [properties] Properties to set
         */
        function PlayerStatus(properties) {
            this.handCards = [];
            this.groups = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerStatus seatId.
         * @member {number} seatId
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.seatId = 0;

        /**
         * PlayerStatus userId.
         * @member {number|Long} userId
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerStatus status.
         * @member {number} status
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.status = 0;

        /**
         * PlayerStatus income.
         * @member {number|Long} income
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.income = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerStatus isBankrupt.
         * @member {number} isBankrupt
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.isBankrupt = 0;

        /**
         * PlayerStatus money.
         * @member {number|Long} money
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerStatus handCards.
         * @member {Array.<number>} handCards
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.handCards = $util.emptyArray;

        /**
         * PlayerStatus groups.
         * @member {Array.<mahjong_common.IChiPengGangGroup>} groups
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.groups = $util.emptyArray;

        /**
         * PlayerStatus isExit.
         * @member {number} isExit
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.isExit = 0;

        /**
         * PlayerStatus optType.
         * @member {number} optType
         * @memberof mahjong_common.PlayerStatus
         * @instance
         */
        PlayerStatus.prototype.optType = 0;

        /**
         * Creates a new PlayerStatus instance using the specified properties.
         * @function create
         * @memberof mahjong_common.PlayerStatus
         * @static
         * @param {mahjong_common.IPlayerStatus=} [properties] Properties to set
         * @returns {mahjong_common.PlayerStatus} PlayerStatus instance
         */
        PlayerStatus.create = function create(properties) {
            return new PlayerStatus(properties);
        };

        /**
         * Encodes the specified PlayerStatus message. Does not implicitly {@link mahjong_common.PlayerStatus.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.PlayerStatus
         * @static
         * @param {mahjong_common.IPlayerStatus} message PlayerStatus message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerStatus.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.status);
            if (message.income != null && message.hasOwnProperty("income"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.income);
            if (message.isBankrupt != null && message.hasOwnProperty("isBankrupt"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.isBankrupt);
            if (message.money != null && message.hasOwnProperty("money"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.money);
            if (message.handCards != null && message.handCards.length)
                for (var i = 0; i < message.handCards.length; ++i)
                    writer.uint32(/* id 7, wireType 0 =*/56).int32(message.handCards[i]);
            if (message.groups != null && message.groups.length)
                for (var i = 0; i < message.groups.length; ++i)
                    $root.mahjong_common.ChiPengGangGroup.encode(message.groups[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.isExit != null && message.hasOwnProperty("isExit"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.isExit);
            if (message.optType != null && message.hasOwnProperty("optType"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.optType);
            return writer;
        };

        /**
         * Encodes the specified PlayerStatus message, length delimited. Does not implicitly {@link mahjong_common.PlayerStatus.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.PlayerStatus
         * @static
         * @param {mahjong_common.IPlayerStatus} message PlayerStatus message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerStatus.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlayerStatus message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.PlayerStatus
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.PlayerStatus} PlayerStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerStatus.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.PlayerStatus();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.status = reader.int32();
                    break;
                case 4:
                    message.income = reader.int64();
                    break;
                case 5:
                    message.isBankrupt = reader.int32();
                    break;
                case 6:
                    message.money = reader.int64();
                    break;
                case 7:
                    if (!(message.handCards && message.handCards.length))
                        message.handCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.handCards.push(reader.int32());
                    } else
                        message.handCards.push(reader.int32());
                    break;
                case 8:
                    if (!(message.groups && message.groups.length))
                        message.groups = [];
                    message.groups.push($root.mahjong_common.ChiPengGangGroup.decode(reader, reader.uint32()));
                    break;
                case 9:
                    message.isExit = reader.int32();
                    break;
                case 10:
                    message.optType = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlayerStatus message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.PlayerStatus
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.PlayerStatus} PlayerStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerStatus.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerStatus message.
         * @function verify
         * @memberof mahjong_common.PlayerStatus
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerStatus.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.income != null && message.hasOwnProperty("income"))
                if (!$util.isInteger(message.income) && !(message.income && $util.isInteger(message.income.low) && $util.isInteger(message.income.high)))
                    return "income: integer|Long expected";
            if (message.isBankrupt != null && message.hasOwnProperty("isBankrupt"))
                if (!$util.isInteger(message.isBankrupt))
                    return "isBankrupt: integer expected";
            if (message.money != null && message.hasOwnProperty("money"))
                if (!$util.isInteger(message.money) && !(message.money && $util.isInteger(message.money.low) && $util.isInteger(message.money.high)))
                    return "money: integer|Long expected";
            if (message.handCards != null && message.hasOwnProperty("handCards")) {
                if (!Array.isArray(message.handCards))
                    return "handCards: array expected";
                for (var i = 0; i < message.handCards.length; ++i)
                    if (!$util.isInteger(message.handCards[i]))
                        return "handCards: integer[] expected";
            }
            if (message.groups != null && message.hasOwnProperty("groups")) {
                if (!Array.isArray(message.groups))
                    return "groups: array expected";
                for (var i = 0; i < message.groups.length; ++i) {
                    var error = $root.mahjong_common.ChiPengGangGroup.verify(message.groups[i]);
                    if (error)
                        return "groups." + error;
                }
            }
            if (message.isExit != null && message.hasOwnProperty("isExit"))
                if (!$util.isInteger(message.isExit))
                    return "isExit: integer expected";
            if (message.optType != null && message.hasOwnProperty("optType"))
                if (!$util.isInteger(message.optType))
                    return "optType: integer expected";
            return null;
        };

        return PlayerStatus;
    })();

    mahjong_common.SettleDetails = (function() {

        /**
         * Properties of a SettleDetails.
         * @memberof mahjong_common
         * @interface ISettleDetails
         * @property {number|null} [optType] SettleDetails optType
         * @property {Array.<number>|null} [seatId] SettleDetails seatId
         * @property {number|Long|null} [money] SettleDetails money
         * @property {number|null} [bei] SettleDetails bei
         */

        /**
         * Constructs a new SettleDetails.
         * @memberof mahjong_common
         * @classdesc Represents a SettleDetails.
         * @implements ISettleDetails
         * @constructor
         * @param {mahjong_common.ISettleDetails=} [properties] Properties to set
         */
        function SettleDetails(properties) {
            this.seatId = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleDetails optType.
         * @member {number} optType
         * @memberof mahjong_common.SettleDetails
         * @instance
         */
        SettleDetails.prototype.optType = 0;

        /**
         * SettleDetails seatId.
         * @member {Array.<number>} seatId
         * @memberof mahjong_common.SettleDetails
         * @instance
         */
        SettleDetails.prototype.seatId = $util.emptyArray;

        /**
         * SettleDetails money.
         * @member {number|Long} money
         * @memberof mahjong_common.SettleDetails
         * @instance
         */
        SettleDetails.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleDetails bei.
         * @member {number} bei
         * @memberof mahjong_common.SettleDetails
         * @instance
         */
        SettleDetails.prototype.bei = 0;

        /**
         * Creates a new SettleDetails instance using the specified properties.
         * @function create
         * @memberof mahjong_common.SettleDetails
         * @static
         * @param {mahjong_common.ISettleDetails=} [properties] Properties to set
         * @returns {mahjong_common.SettleDetails} SettleDetails instance
         */
        SettleDetails.create = function create(properties) {
            return new SettleDetails(properties);
        };

        /**
         * Encodes the specified SettleDetails message. Does not implicitly {@link mahjong_common.SettleDetails.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.SettleDetails
         * @static
         * @param {mahjong_common.ISettleDetails} message SettleDetails message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleDetails.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.optType != null && message.hasOwnProperty("optType"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.optType);
            if (message.seatId != null && message.seatId.length)
                for (var i = 0; i < message.seatId.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seatId[i]);
            if (message.money != null && message.hasOwnProperty("money"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.money);
            if (message.bei != null && message.hasOwnProperty("bei"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.bei);
            return writer;
        };

        /**
         * Encodes the specified SettleDetails message, length delimited. Does not implicitly {@link mahjong_common.SettleDetails.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.SettleDetails
         * @static
         * @param {mahjong_common.ISettleDetails} message SettleDetails message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleDetails.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleDetails message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.SettleDetails
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.SettleDetails} SettleDetails
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleDetails.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.SettleDetails();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.optType = reader.int32();
                    break;
                case 2:
                    if (!(message.seatId && message.seatId.length))
                        message.seatId = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.seatId.push(reader.int32());
                    } else
                        message.seatId.push(reader.int32());
                    break;
                case 3:
                    message.money = reader.int64();
                    break;
                case 4:
                    message.bei = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleDetails message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.SettleDetails
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.SettleDetails} SettleDetails
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleDetails.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleDetails message.
         * @function verify
         * @memberof mahjong_common.SettleDetails
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleDetails.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.optType != null && message.hasOwnProperty("optType"))
                if (!$util.isInteger(message.optType))
                    return "optType: integer expected";
            if (message.seatId != null && message.hasOwnProperty("seatId")) {
                if (!Array.isArray(message.seatId))
                    return "seatId: array expected";
                for (var i = 0; i < message.seatId.length; ++i)
                    if (!$util.isInteger(message.seatId[i]))
                        return "seatId: integer[] expected";
            }
            if (message.money != null && message.hasOwnProperty("money"))
                if (!$util.isInteger(message.money) && !(message.money && $util.isInteger(message.money.low) && $util.isInteger(message.money.high)))
                    return "money: integer|Long expected";
            if (message.bei != null && message.hasOwnProperty("bei"))
                if (!$util.isInteger(message.bei))
                    return "bei: integer expected";
            return null;
        };

        return SettleDetails;
    })();

    mahjong_common.BloodSettleInfo = (function() {

        /**
         * Properties of a BloodSettleInfo.
         * @memberof mahjong_common
         * @interface IBloodSettleInfo
         * @property {number|null} [seatId] BloodSettleInfo seatId
         * @property {number|Long|null} [money] BloodSettleInfo money
         */

        /**
         * Constructs a new BloodSettleInfo.
         * @memberof mahjong_common
         * @classdesc Represents a BloodSettleInfo.
         * @implements IBloodSettleInfo
         * @constructor
         * @param {mahjong_common.IBloodSettleInfo=} [properties] Properties to set
         */
        function BloodSettleInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BloodSettleInfo seatId.
         * @member {number} seatId
         * @memberof mahjong_common.BloodSettleInfo
         * @instance
         */
        BloodSettleInfo.prototype.seatId = 0;

        /**
         * BloodSettleInfo money.
         * @member {number|Long} money
         * @memberof mahjong_common.BloodSettleInfo
         * @instance
         */
        BloodSettleInfo.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new BloodSettleInfo instance using the specified properties.
         * @function create
         * @memberof mahjong_common.BloodSettleInfo
         * @static
         * @param {mahjong_common.IBloodSettleInfo=} [properties] Properties to set
         * @returns {mahjong_common.BloodSettleInfo} BloodSettleInfo instance
         */
        BloodSettleInfo.create = function create(properties) {
            return new BloodSettleInfo(properties);
        };

        /**
         * Encodes the specified BloodSettleInfo message. Does not implicitly {@link mahjong_common.BloodSettleInfo.verify|verify} messages.
         * @function encode
         * @memberof mahjong_common.BloodSettleInfo
         * @static
         * @param {mahjong_common.IBloodSettleInfo} message BloodSettleInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BloodSettleInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.money != null && message.hasOwnProperty("money"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.money);
            return writer;
        };

        /**
         * Encodes the specified BloodSettleInfo message, length delimited. Does not implicitly {@link mahjong_common.BloodSettleInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_common.BloodSettleInfo
         * @static
         * @param {mahjong_common.IBloodSettleInfo} message BloodSettleInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BloodSettleInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BloodSettleInfo message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_common.BloodSettleInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_common.BloodSettleInfo} BloodSettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BloodSettleInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_common.BloodSettleInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.money = reader.int64();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BloodSettleInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_common.BloodSettleInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_common.BloodSettleInfo} BloodSettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BloodSettleInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BloodSettleInfo message.
         * @function verify
         * @memberof mahjong_common.BloodSettleInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BloodSettleInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.money != null && message.hasOwnProperty("money"))
                if (!$util.isInteger(message.money) && !(message.money && $util.isInteger(message.money.low) && $util.isInteger(message.money.high)))
                    return "money: integer|Long expected";
            return null;
        };

        return BloodSettleInfo;
    })();

    return mahjong_common;
})();

$root.mahjong_region = (function() {

    /**
     * Namespace mahjong_region.
     * @exports mahjong_region
     * @namespace
     */
    var mahjong_region = {};

    mahjong_region.UserPaoQian = (function() {

        /**
         * Properties of a UserPaoQian.
         * @memberof mahjong_region
         * @interface IUserPaoQian
         * @property {number|null} [seatId] UserPaoQian seatId
         * @property {number|Long|null} [userId] UserPaoQian userId
         * @property {number|null} [option] UserPaoQian option
         */

        /**
         * Constructs a new UserPaoQian.
         * @memberof mahjong_region
         * @classdesc Represents a UserPaoQian.
         * @implements IUserPaoQian
         * @constructor
         * @param {mahjong_region.IUserPaoQian=} [properties] Properties to set
         */
        function UserPaoQian(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserPaoQian seatId.
         * @member {number} seatId
         * @memberof mahjong_region.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.seatId = 0;

        /**
         * UserPaoQian userId.
         * @member {number|Long} userId
         * @memberof mahjong_region.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserPaoQian option.
         * @member {number} option
         * @memberof mahjong_region.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.option = 0;

        /**
         * Creates a new UserPaoQian instance using the specified properties.
         * @function create
         * @memberof mahjong_region.UserPaoQian
         * @static
         * @param {mahjong_region.IUserPaoQian=} [properties] Properties to set
         * @returns {mahjong_region.UserPaoQian} UserPaoQian instance
         */
        UserPaoQian.create = function create(properties) {
            return new UserPaoQian(properties);
        };

        /**
         * Encodes the specified UserPaoQian message. Does not implicitly {@link mahjong_region.UserPaoQian.verify|verify} messages.
         * @function encode
         * @memberof mahjong_region.UserPaoQian
         * @static
         * @param {mahjong_region.IUserPaoQian} message UserPaoQian message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserPaoQian.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.option != null && message.hasOwnProperty("option"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.option);
            return writer;
        };

        /**
         * Encodes the specified UserPaoQian message, length delimited. Does not implicitly {@link mahjong_region.UserPaoQian.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_region.UserPaoQian
         * @static
         * @param {mahjong_region.IUserPaoQian} message UserPaoQian message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserPaoQian.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_region.UserPaoQian
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_region.UserPaoQian} UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserPaoQian.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_region.UserPaoQian();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.userId = reader.int64();
                    break;
                case 3:
                    message.option = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_region.UserPaoQian
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_region.UserPaoQian} UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserPaoQian.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserPaoQian message.
         * @function verify
         * @memberof mahjong_region.UserPaoQian
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserPaoQian.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.option != null && message.hasOwnProperty("option"))
                if (!$util.isInteger(message.option))
                    return "option: integer expected";
            return null;
        };

        return UserPaoQian;
    })();

    mahjong_region.PaoQianOption = (function() {

        /**
         * Properties of a PaoQianOption.
         * @memberof mahjong_region
         * @interface IPaoQianOption
         * @property {Array.<number>|null} [options] PaoQianOption options
         */

        /**
         * Constructs a new PaoQianOption.
         * @memberof mahjong_region
         * @classdesc Represents a PaoQianOption.
         * @implements IPaoQianOption
         * @constructor
         * @param {mahjong_region.IPaoQianOption=} [properties] Properties to set
         */
        function PaoQianOption(properties) {
            this.options = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PaoQianOption options.
         * @member {Array.<number>} options
         * @memberof mahjong_region.PaoQianOption
         * @instance
         */
        PaoQianOption.prototype.options = $util.emptyArray;

        /**
         * Creates a new PaoQianOption instance using the specified properties.
         * @function create
         * @memberof mahjong_region.PaoQianOption
         * @static
         * @param {mahjong_region.IPaoQianOption=} [properties] Properties to set
         * @returns {mahjong_region.PaoQianOption} PaoQianOption instance
         */
        PaoQianOption.create = function create(properties) {
            return new PaoQianOption(properties);
        };

        /**
         * Encodes the specified PaoQianOption message. Does not implicitly {@link mahjong_region.PaoQianOption.verify|verify} messages.
         * @function encode
         * @memberof mahjong_region.PaoQianOption
         * @static
         * @param {mahjong_region.IPaoQianOption} message PaoQianOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaoQianOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.options[i]);
            return writer;
        };

        /**
         * Encodes the specified PaoQianOption message, length delimited. Does not implicitly {@link mahjong_region.PaoQianOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_region.PaoQianOption
         * @static
         * @param {mahjong_region.IPaoQianOption} message PaoQianOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaoQianOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_region.PaoQianOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_region.PaoQianOption} PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaoQianOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_region.PaoQianOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.options && message.options.length))
                        message.options = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.options.push(reader.int32());
                    } else
                        message.options.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_region.PaoQianOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_region.PaoQianOption} PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaoQianOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PaoQianOption message.
         * @function verify
         * @memberof mahjong_region.PaoQianOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PaoQianOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.options != null && message.hasOwnProperty("options")) {
                if (!Array.isArray(message.options))
                    return "options: array expected";
                for (var i = 0; i < message.options.length; ++i)
                    if (!$util.isInteger(message.options[i]))
                        return "options: integer[] expected";
            }
            return null;
        };

        return PaoQianOption;
    })();

    mahjong_region.DoubleCards = (function() {

        /**
         * Properties of a DoubleCards.
         * @memberof mahjong_region
         * @interface IDoubleCards
         * @property {number|null} [banker] DoubleCards banker
         * @property {Array.<number>|null} [doubleCards] DoubleCards doubleCards
         * @property {Array.<number>|null} [winners] DoubleCards winners
         * @property {Array.<number>|null} [zhongmaCards] DoubleCards zhongmaCards
         * @property {number|null} [nBlood] DoubleCards nBlood
         */

        /**
         * Constructs a new DoubleCards.
         * @memberof mahjong_region
         * @classdesc Represents a DoubleCards.
         * @implements IDoubleCards
         * @constructor
         * @param {mahjong_region.IDoubleCards=} [properties] Properties to set
         */
        function DoubleCards(properties) {
            this.doubleCards = [];
            this.winners = [];
            this.zhongmaCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DoubleCards banker.
         * @member {number} banker
         * @memberof mahjong_region.DoubleCards
         * @instance
         */
        DoubleCards.prototype.banker = 0;

        /**
         * DoubleCards doubleCards.
         * @member {Array.<number>} doubleCards
         * @memberof mahjong_region.DoubleCards
         * @instance
         */
        DoubleCards.prototype.doubleCards = $util.emptyArray;

        /**
         * DoubleCards winners.
         * @member {Array.<number>} winners
         * @memberof mahjong_region.DoubleCards
         * @instance
         */
        DoubleCards.prototype.winners = $util.emptyArray;

        /**
         * DoubleCards zhongmaCards.
         * @member {Array.<number>} zhongmaCards
         * @memberof mahjong_region.DoubleCards
         * @instance
         */
        DoubleCards.prototype.zhongmaCards = $util.emptyArray;

        /**
         * DoubleCards nBlood.
         * @member {number} nBlood
         * @memberof mahjong_region.DoubleCards
         * @instance
         */
        DoubleCards.prototype.nBlood = 0;

        /**
         * Creates a new DoubleCards instance using the specified properties.
         * @function create
         * @memberof mahjong_region.DoubleCards
         * @static
         * @param {mahjong_region.IDoubleCards=} [properties] Properties to set
         * @returns {mahjong_region.DoubleCards} DoubleCards instance
         */
        DoubleCards.create = function create(properties) {
            return new DoubleCards(properties);
        };

        /**
         * Encodes the specified DoubleCards message. Does not implicitly {@link mahjong_region.DoubleCards.verify|verify} messages.
         * @function encode
         * @memberof mahjong_region.DoubleCards
         * @static
         * @param {mahjong_region.IDoubleCards} message DoubleCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DoubleCards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.banker != null && message.hasOwnProperty("banker"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.banker);
            if (message.doubleCards != null && message.doubleCards.length)
                for (var i = 0; i < message.doubleCards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.doubleCards[i]);
            if (message.winners != null && message.winners.length)
                for (var i = 0; i < message.winners.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.winners[i]);
            if (message.zhongmaCards != null && message.zhongmaCards.length)
                for (var i = 0; i < message.zhongmaCards.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.zhongmaCards[i]);
            if (message.nBlood != null && message.hasOwnProperty("nBlood"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.nBlood);
            return writer;
        };

        /**
         * Encodes the specified DoubleCards message, length delimited. Does not implicitly {@link mahjong_region.DoubleCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_region.DoubleCards
         * @static
         * @param {mahjong_region.IDoubleCards} message DoubleCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DoubleCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DoubleCards message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_region.DoubleCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_region.DoubleCards} DoubleCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DoubleCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_region.DoubleCards();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.banker = reader.int32();
                    break;
                case 2:
                    if (!(message.doubleCards && message.doubleCards.length))
                        message.doubleCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.doubleCards.push(reader.int32());
                    } else
                        message.doubleCards.push(reader.int32());
                    break;
                case 3:
                    if (!(message.winners && message.winners.length))
                        message.winners = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.winners.push(reader.int32());
                    } else
                        message.winners.push(reader.int32());
                    break;
                case 4:
                    if (!(message.zhongmaCards && message.zhongmaCards.length))
                        message.zhongmaCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.zhongmaCards.push(reader.int32());
                    } else
                        message.zhongmaCards.push(reader.int32());
                    break;
                case 5:
                    message.nBlood = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DoubleCards message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_region.DoubleCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_region.DoubleCards} DoubleCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DoubleCards.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DoubleCards message.
         * @function verify
         * @memberof mahjong_region.DoubleCards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DoubleCards.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.banker != null && message.hasOwnProperty("banker"))
                if (!$util.isInteger(message.banker))
                    return "banker: integer expected";
            if (message.doubleCards != null && message.hasOwnProperty("doubleCards")) {
                if (!Array.isArray(message.doubleCards))
                    return "doubleCards: array expected";
                for (var i = 0; i < message.doubleCards.length; ++i)
                    if (!$util.isInteger(message.doubleCards[i]))
                        return "doubleCards: integer[] expected";
            }
            if (message.winners != null && message.hasOwnProperty("winners")) {
                if (!Array.isArray(message.winners))
                    return "winners: array expected";
                for (var i = 0; i < message.winners.length; ++i)
                    if (!$util.isInteger(message.winners[i]))
                        return "winners: integer[] expected";
            }
            if (message.zhongmaCards != null && message.hasOwnProperty("zhongmaCards")) {
                if (!Array.isArray(message.zhongmaCards))
                    return "zhongmaCards: array expected";
                for (var i = 0; i < message.zhongmaCards.length; ++i)
                    if (!$util.isInteger(message.zhongmaCards[i]))
                        return "zhongmaCards: integer[] expected";
            }
            if (message.nBlood != null && message.hasOwnProperty("nBlood"))
                if (!$util.isInteger(message.nBlood))
                    return "nBlood: integer expected";
            return null;
        };

        return DoubleCards;
    })();

    mahjong_region.jiangmalimit = (function() {

        /**
         * Properties of a jiangmalimit.
         * @memberof mahjong_region
         * @interface Ijiangmalimit
         * @property {number|null} [limit] jiangmalimit limit
         */

        /**
         * Constructs a new jiangmalimit.
         * @memberof mahjong_region
         * @classdesc Represents a jiangmalimit.
         * @implements Ijiangmalimit
         * @constructor
         * @param {mahjong_region.Ijiangmalimit=} [properties] Properties to set
         */
        function jiangmalimit(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * jiangmalimit limit.
         * @member {number} limit
         * @memberof mahjong_region.jiangmalimit
         * @instance
         */
        jiangmalimit.prototype.limit = 0;

        /**
         * Creates a new jiangmalimit instance using the specified properties.
         * @function create
         * @memberof mahjong_region.jiangmalimit
         * @static
         * @param {mahjong_region.Ijiangmalimit=} [properties] Properties to set
         * @returns {mahjong_region.jiangmalimit} jiangmalimit instance
         */
        jiangmalimit.create = function create(properties) {
            return new jiangmalimit(properties);
        };

        /**
         * Encodes the specified jiangmalimit message. Does not implicitly {@link mahjong_region.jiangmalimit.verify|verify} messages.
         * @function encode
         * @memberof mahjong_region.jiangmalimit
         * @static
         * @param {mahjong_region.Ijiangmalimit} message jiangmalimit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        jiangmalimit.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.limit != null && message.hasOwnProperty("limit"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.limit);
            return writer;
        };

        /**
         * Encodes the specified jiangmalimit message, length delimited. Does not implicitly {@link mahjong_region.jiangmalimit.verify|verify} messages.
         * @function encodeDelimited
         * @memberof mahjong_region.jiangmalimit
         * @static
         * @param {mahjong_region.Ijiangmalimit} message jiangmalimit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        jiangmalimit.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a jiangmalimit message from the specified reader or buffer.
         * @function decode
         * @memberof mahjong_region.jiangmalimit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {mahjong_region.jiangmalimit} jiangmalimit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        jiangmalimit.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.mahjong_region.jiangmalimit();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.limit = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a jiangmalimit message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof mahjong_region.jiangmalimit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {mahjong_region.jiangmalimit} jiangmalimit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        jiangmalimit.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a jiangmalimit message.
         * @function verify
         * @memberof mahjong_region.jiangmalimit
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        jiangmalimit.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.limit != null && message.hasOwnProperty("limit"))
                if (!$util.isInteger(message.limit))
                    return "limit: integer expected";
            return null;
        };

        return jiangmalimit;
    })();

    return mahjong_region;
})();

$root.xgpghmj = {};
$root.xgpghmj.mahjong_region = $root.mahjong_region;
$root.xgpghmj.mahjong_common = $root.mahjong_common;
$root.xgpghmj.mahjong = $root.mahjong;
