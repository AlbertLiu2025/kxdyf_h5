 (function(global){global.$protobuf = global.protobuf;
$protobuf.roots.default=global;})(typeof window !== "undefined" && window|| typeof global !== "undefined" && global|| typeof self   !== "undefined" && self|| this)
// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.Common = (function() {

    /**
     * Namespace Common.
     * @exports Common
     * @namespace
     */
    var Common = {};

    Common.HuInfo = (function() {

        /**
         * Properties of a HuInfo.
         * @memberof Common
         * @interface IHuInfo
         * @property {number|null} [card] HuInfo card
         * @property {number|null} [huType] HuInfo huType
         * @property {number|null} [remain] HuInfo remain
         * @property {number|null} [totalFan] HuInfo totalFan
         * @property {number|null} [totalBei] HuInfo totalBei
         * @property {Array.<Common.IFanInfo>|null} [fanInfo] HuInfo fanInfo
         */

        /**
         * Constructs a new HuInfo.
         * @memberof Common
         * @classdesc Represents a HuInfo.
         * @implements IHuInfo
         * @constructor
         * @param {Common.IHuInfo=} [properties] Properties to set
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
         * @memberof Common.HuInfo
         * @instance
         */
        HuInfo.prototype.card = 0;

        /**
         * HuInfo huType.
         * @member {number} huType
         * @memberof Common.HuInfo
         * @instance
         */
        HuInfo.prototype.huType = 0;

        /**
         * HuInfo remain.
         * @member {number} remain
         * @memberof Common.HuInfo
         * @instance
         */
        HuInfo.prototype.remain = 0;

        /**
         * HuInfo totalFan.
         * @member {number} totalFan
         * @memberof Common.HuInfo
         * @instance
         */
        HuInfo.prototype.totalFan = 0;

        /**
         * HuInfo totalBei.
         * @member {number} totalBei
         * @memberof Common.HuInfo
         * @instance
         */
        HuInfo.prototype.totalBei = 0;

        /**
         * HuInfo fanInfo.
         * @member {Array.<Common.IFanInfo>} fanInfo
         * @memberof Common.HuInfo
         * @instance
         */
        HuInfo.prototype.fanInfo = $util.emptyArray;

        /**
         * Creates a new HuInfo instance using the specified properties.
         * @function create
         * @memberof Common.HuInfo
         * @static
         * @param {Common.IHuInfo=} [properties] Properties to set
         * @returns {Common.HuInfo} HuInfo instance
         */
        HuInfo.create = function create(properties) {
            return new HuInfo(properties);
        };

        /**
         * Encodes the specified HuInfo message. Does not implicitly {@link Common.HuInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.HuInfo
         * @static
         * @param {Common.IHuInfo} message HuInfo message or plain object to encode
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
                    $root.Common.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified HuInfo message, length delimited. Does not implicitly {@link Common.HuInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.HuInfo
         * @static
         * @param {Common.IHuInfo} message HuInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.HuInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.HuInfo} HuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.HuInfo();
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
                    message.fanInfo.push($root.Common.FanInfo.decode(reader, reader.uint32()));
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
         * @memberof Common.HuInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.HuInfo} HuInfo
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
         * @memberof Common.HuInfo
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
                    var error = $root.Common.FanInfo.verify(message.fanInfo[i]);
                    if (error)
                        return "fanInfo." + error;
                }
            }
            return null;
        };

        return HuInfo;
    })();

    Common.TingInfo = (function() {

        /**
         * Properties of a TingInfo.
         * @memberof Common
         * @interface ITingInfo
         * @property {number|null} [card] TingInfo card
         * @property {Array.<Common.IHuInfo>|null} [info] TingInfo info
         */

        /**
         * Constructs a new TingInfo.
         * @memberof Common
         * @classdesc Represents a TingInfo.
         * @implements ITingInfo
         * @constructor
         * @param {Common.ITingInfo=} [properties] Properties to set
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
         * @memberof Common.TingInfo
         * @instance
         */
        TingInfo.prototype.card = 0;

        /**
         * TingInfo info.
         * @member {Array.<Common.IHuInfo>} info
         * @memberof Common.TingInfo
         * @instance
         */
        TingInfo.prototype.info = $util.emptyArray;

        /**
         * Creates a new TingInfo instance using the specified properties.
         * @function create
         * @memberof Common.TingInfo
         * @static
         * @param {Common.ITingInfo=} [properties] Properties to set
         * @returns {Common.TingInfo} TingInfo instance
         */
        TingInfo.create = function create(properties) {
            return new TingInfo(properties);
        };

        /**
         * Encodes the specified TingInfo message. Does not implicitly {@link Common.TingInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.TingInfo
         * @static
         * @param {Common.ITingInfo} message TingInfo message or plain object to encode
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
                    $root.Common.HuInfo.encode(message.info[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TingInfo message, length delimited. Does not implicitly {@link Common.TingInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.TingInfo
         * @static
         * @param {Common.ITingInfo} message TingInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TingInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TingInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.TingInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.TingInfo} TingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TingInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.TingInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.card = reader.int32();
                    break;
                case 2:
                    if (!(message.info && message.info.length))
                        message.info = [];
                    message.info.push($root.Common.HuInfo.decode(reader, reader.uint32()));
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
         * @memberof Common.TingInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.TingInfo} TingInfo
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
         * @memberof Common.TingInfo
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
                    var error = $root.Common.HuInfo.verify(message.info[i]);
                    if (error)
                        return "info." + error;
                }
            }
            return null;
        };

        return TingInfo;
    })();

    Common.FanInfo = (function() {

        /**
         * Properties of a FanInfo.
         * @memberof Common
         * @interface IFanInfo
         * @property {string|null} [type] FanInfo type
         * @property {number|null} [fan] FanInfo fan
         * @property {number|null} [bei] FanInfo bei
         */

        /**
         * Constructs a new FanInfo.
         * @memberof Common
         * @classdesc Represents a FanInfo.
         * @implements IFanInfo
         * @constructor
         * @param {Common.IFanInfo=} [properties] Properties to set
         */
        function FanInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FanInfo type.
         * @member {string} type
         * @memberof Common.FanInfo
         * @instance
         */
        FanInfo.prototype.type = "";

        /**
         * FanInfo fan.
         * @member {number} fan
         * @memberof Common.FanInfo
         * @instance
         */
        FanInfo.prototype.fan = 0;

        /**
         * FanInfo bei.
         * @member {number} bei
         * @memberof Common.FanInfo
         * @instance
         */
        FanInfo.prototype.bei = 0;

        /**
         * Creates a new FanInfo instance using the specified properties.
         * @function create
         * @memberof Common.FanInfo
         * @static
         * @param {Common.IFanInfo=} [properties] Properties to set
         * @returns {Common.FanInfo} FanInfo instance
         */
        FanInfo.create = function create(properties) {
            return new FanInfo(properties);
        };

        /**
         * Encodes the specified FanInfo message. Does not implicitly {@link Common.FanInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.FanInfo
         * @static
         * @param {Common.IFanInfo} message FanInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.type != null && message.hasOwnProperty("type"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.type);
            if (message.fan != null && message.hasOwnProperty("fan"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.fan);
            if (message.bei != null && message.hasOwnProperty("bei"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.bei);
            return writer;
        };

        /**
         * Encodes the specified FanInfo message, length delimited. Does not implicitly {@link Common.FanInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.FanInfo
         * @static
         * @param {Common.IFanInfo} message FanInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FanInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.FanInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.FanInfo} FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.FanInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.type = reader.string();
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
         * @memberof Common.FanInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.FanInfo} FanInfo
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
         * @memberof Common.FanInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FanInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isString(message.type))
                    return "type: string expected";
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

    Common.SettleInfo = (function() {

        /**
         * Properties of a SettleInfo.
         * @memberof Common
         * @interface ISettleInfo
         * @property {number|null} [fan] SettleInfo fan
         * @property {number|null} [bei] SettleInfo bei
         * @property {number|null} [bWin] SettleInfo bWin
         * @property {Array.<Common.IFanInfo>|null} [fanInfo] SettleInfo fanInfo
         * @property {number|Long|null} [turnExp] SettleInfo turnExp
         * @property {number|Long|null} [winMoney] SettleInfo winMoney
         * @property {number|Long|null} [turnMoney] SettleInfo turnMoney
         * @property {Array.<Common.ISettleMoney>|null} [moneyItemList] SettleInfo moneyItemList
         * @property {number|null} [isBroked] SettleInfo isBroked
         * @property {number|null} [isLessWin] SettleInfo isLessWin
         * @property {number|null} [isTing] SettleInfo isTing
         * @property {number|null} [totalFan] SettleInfo totalFan
         * @property {number|null} [fengDingFan] SettleInfo fengDingFan
         */

        /**
         * Constructs a new SettleInfo.
         * @memberof Common
         * @classdesc Represents a SettleInfo.
         * @implements ISettleInfo
         * @constructor
         * @param {Common.ISettleInfo=} [properties] Properties to set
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
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.fan = 0;

        /**
         * SettleInfo bei.
         * @member {number} bei
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.bei = 0;

        /**
         * SettleInfo bWin.
         * @member {number} bWin
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.bWin = 0;

        /**
         * SettleInfo fanInfo.
         * @member {Array.<Common.IFanInfo>} fanInfo
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.fanInfo = $util.emptyArray;

        /**
         * SettleInfo turnExp.
         * @member {number|Long} turnExp
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.turnExp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleInfo winMoney.
         * @member {number|Long} winMoney
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.winMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleInfo turnMoney.
         * @member {number|Long} turnMoney
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.turnMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleInfo moneyItemList.
         * @member {Array.<Common.ISettleMoney>} moneyItemList
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.moneyItemList = $util.emptyArray;

        /**
         * SettleInfo isBroked.
         * @member {number} isBroked
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.isBroked = 0;

        /**
         * SettleInfo isLessWin.
         * @member {number} isLessWin
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.isLessWin = 0;

        /**
         * SettleInfo isTing.
         * @member {number} isTing
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.isTing = 0;

        /**
         * SettleInfo totalFan.
         * @member {number} totalFan
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.totalFan = 0;

        /**
         * SettleInfo fengDingFan.
         * @member {number} fengDingFan
         * @memberof Common.SettleInfo
         * @instance
         */
        SettleInfo.prototype.fengDingFan = 0;

        /**
         * Creates a new SettleInfo instance using the specified properties.
         * @function create
         * @memberof Common.SettleInfo
         * @static
         * @param {Common.ISettleInfo=} [properties] Properties to set
         * @returns {Common.SettleInfo} SettleInfo instance
         */
        SettleInfo.create = function create(properties) {
            return new SettleInfo(properties);
        };

        /**
         * Encodes the specified SettleInfo message. Does not implicitly {@link Common.SettleInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.SettleInfo
         * @static
         * @param {Common.ISettleInfo} message SettleInfo message or plain object to encode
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
                    $root.Common.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.turnExp != null && message.hasOwnProperty("turnExp"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.turnExp);
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.winMoney);
            if (message.turnMoney != null && message.hasOwnProperty("turnMoney"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.turnMoney);
            if (message.moneyItemList != null && message.moneyItemList.length)
                for (var i = 0; i < message.moneyItemList.length; ++i)
                    $root.Common.SettleMoney.encode(message.moneyItemList[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.isBroked);
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.isLessWin);
            if (message.isTing != null && message.hasOwnProperty("isTing"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.isTing);
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.totalFan);
            if (message.fengDingFan != null && message.hasOwnProperty("fengDingFan"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.fengDingFan);
            return writer;
        };

        /**
         * Encodes the specified SettleInfo message, length delimited. Does not implicitly {@link Common.SettleInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.SettleInfo
         * @static
         * @param {Common.ISettleInfo} message SettleInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.SettleInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.SettleInfo} SettleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.SettleInfo();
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
                    message.fanInfo.push($root.Common.FanInfo.decode(reader, reader.uint32()));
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
                    message.moneyItemList.push($root.Common.SettleMoney.decode(reader, reader.uint32()));
                    break;
                case 9:
                    message.isBroked = reader.int32();
                    break;
                case 10:
                    message.isLessWin = reader.int32();
                    break;
                case 11:
                    message.isTing = reader.int32();
                    break;
                case 12:
                    message.totalFan = reader.int32();
                    break;
                case 13:
                    message.fengDingFan = reader.int32();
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
         * @memberof Common.SettleInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.SettleInfo} SettleInfo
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
         * @memberof Common.SettleInfo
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
                    var error = $root.Common.FanInfo.verify(message.fanInfo[i]);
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
                    var error = $root.Common.SettleMoney.verify(message.moneyItemList[i]);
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
            if (message.isTing != null && message.hasOwnProperty("isTing"))
                if (!$util.isInteger(message.isTing))
                    return "isTing: integer expected";
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                if (!$util.isInteger(message.totalFan))
                    return "totalFan: integer expected";
            if (message.fengDingFan != null && message.hasOwnProperty("fengDingFan"))
                if (!$util.isInteger(message.fengDingFan))
                    return "fengDingFan: integer expected";
            return null;
        };

        return SettleInfo;
    })();

    Common.SettleMoney = (function() {

        /**
         * Properties of a SettleMoney.
         * @memberof Common
         * @interface ISettleMoney
         * @property {string|null} [name] SettleMoney name
         * @property {number|Long|null} [totalMoney] SettleMoney totalMoney
         * @property {Array.<number|Long>|null} [p2pMoney] SettleMoney p2pMoney
         * @property {number|null} [isShow] SettleMoney isShow
         */

        /**
         * Constructs a new SettleMoney.
         * @memberof Common
         * @classdesc Represents a SettleMoney.
         * @implements ISettleMoney
         * @constructor
         * @param {Common.ISettleMoney=} [properties] Properties to set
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
         * @memberof Common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.name = "";

        /**
         * SettleMoney totalMoney.
         * @member {number|Long} totalMoney
         * @memberof Common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.totalMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SettleMoney p2pMoney.
         * @member {Array.<number|Long>} p2pMoney
         * @memberof Common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.p2pMoney = $util.emptyArray;

        /**
         * SettleMoney isShow.
         * @member {number} isShow
         * @memberof Common.SettleMoney
         * @instance
         */
        SettleMoney.prototype.isShow = 0;

        /**
         * Creates a new SettleMoney instance using the specified properties.
         * @function create
         * @memberof Common.SettleMoney
         * @static
         * @param {Common.ISettleMoney=} [properties] Properties to set
         * @returns {Common.SettleMoney} SettleMoney instance
         */
        SettleMoney.create = function create(properties) {
            return new SettleMoney(properties);
        };

        /**
         * Encodes the specified SettleMoney message. Does not implicitly {@link Common.SettleMoney.verify|verify} messages.
         * @function encode
         * @memberof Common.SettleMoney
         * @static
         * @param {Common.ISettleMoney} message SettleMoney message or plain object to encode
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
         * Encodes the specified SettleMoney message, length delimited. Does not implicitly {@link Common.SettleMoney.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.SettleMoney
         * @static
         * @param {Common.ISettleMoney} message SettleMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleMoney.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleMoney message from the specified reader or buffer.
         * @function decode
         * @memberof Common.SettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.SettleMoney} SettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleMoney.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.SettleMoney();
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
         * @memberof Common.SettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.SettleMoney} SettleMoney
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
         * @memberof Common.SettleMoney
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

    Common.Card = (function() {

        /**
         * Properties of a Card.
         * @memberof Common
         * @interface ICard
         * @property {number|null} [card] Card card
         * @property {number|null} [status] Card status
         */

        /**
         * Constructs a new Card.
         * @memberof Common
         * @classdesc Represents a Card.
         * @implements ICard
         * @constructor
         * @param {Common.ICard=} [properties] Properties to set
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
         * @memberof Common.Card
         * @instance
         */
        Card.prototype.card = 0;

        /**
         * Card status.
         * @member {number} status
         * @memberof Common.Card
         * @instance
         */
        Card.prototype.status = 0;

        /**
         * Creates a new Card instance using the specified properties.
         * @function create
         * @memberof Common.Card
         * @static
         * @param {Common.ICard=} [properties] Properties to set
         * @returns {Common.Card} Card instance
         */
        Card.create = function create(properties) {
            return new Card(properties);
        };

        /**
         * Encodes the specified Card message. Does not implicitly {@link Common.Card.verify|verify} messages.
         * @function encode
         * @memberof Common.Card
         * @static
         * @param {Common.ICard} message Card message or plain object to encode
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
         * Encodes the specified Card message, length delimited. Does not implicitly {@link Common.Card.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.Card
         * @static
         * @param {Common.ICard} message Card message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Card.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Card message from the specified reader or buffer.
         * @function decode
         * @memberof Common.Card
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.Card} Card
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Card.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.Card();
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
         * @memberof Common.Card
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.Card} Card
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
         * @memberof Common.Card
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

    Common.Cards = (function() {

        /**
         * Properties of a Cards.
         * @memberof Common
         * @interface ICards
         * @property {Array.<number>|null} [cards] Cards cards
         */

        /**
         * Constructs a new Cards.
         * @memberof Common
         * @classdesc Represents a Cards.
         * @implements ICards
         * @constructor
         * @param {Common.ICards=} [properties] Properties to set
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
         * @memberof Common.Cards
         * @instance
         */
        Cards.prototype.cards = $util.emptyArray;

        /**
         * Creates a new Cards instance using the specified properties.
         * @function create
         * @memberof Common.Cards
         * @static
         * @param {Common.ICards=} [properties] Properties to set
         * @returns {Common.Cards} Cards instance
         */
        Cards.create = function create(properties) {
            return new Cards(properties);
        };

        /**
         * Encodes the specified Cards message. Does not implicitly {@link Common.Cards.verify|verify} messages.
         * @function encode
         * @memberof Common.Cards
         * @static
         * @param {Common.ICards} message Cards message or plain object to encode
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
         * Encodes the specified Cards message, length delimited. Does not implicitly {@link Common.Cards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.Cards
         * @static
         * @param {Common.ICards} message Cards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Cards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Cards message from the specified reader or buffer.
         * @function decode
         * @memberof Common.Cards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.Cards} Cards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Cards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.Cards();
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
         * @memberof Common.Cards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.Cards} Cards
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
         * @memberof Common.Cards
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

    Common.HandOpGroup = (function() {

        /**
         * Properties of a HandOpGroup.
         * @memberof Common
         * @interface IHandOpGroup
         * @property {number|Long|null} [opCode] HandOpGroup opCode
         * @property {Array.<number>|null} [opCards] HandOpGroup opCards
         */

        /**
         * Constructs a new HandOpGroup.
         * @memberof Common
         * @classdesc Represents a HandOpGroup.
         * @implements IHandOpGroup
         * @constructor
         * @param {Common.IHandOpGroup=} [properties] Properties to set
         */
        function HandOpGroup(properties) {
            this.opCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HandOpGroup opCode.
         * @member {number|Long} opCode
         * @memberof Common.HandOpGroup
         * @instance
         */
        HandOpGroup.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * HandOpGroup opCards.
         * @member {Array.<number>} opCards
         * @memberof Common.HandOpGroup
         * @instance
         */
        HandOpGroup.prototype.opCards = $util.emptyArray;

        /**
         * Creates a new HandOpGroup instance using the specified properties.
         * @function create
         * @memberof Common.HandOpGroup
         * @static
         * @param {Common.IHandOpGroup=} [properties] Properties to set
         * @returns {Common.HandOpGroup} HandOpGroup instance
         */
        HandOpGroup.create = function create(properties) {
            return new HandOpGroup(properties);
        };

        /**
         * Encodes the specified HandOpGroup message. Does not implicitly {@link Common.HandOpGroup.verify|verify} messages.
         * @function encode
         * @memberof Common.HandOpGroup
         * @static
         * @param {Common.IHandOpGroup} message HandOpGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandOpGroup.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.opCode);
            if (message.opCards != null && message.opCards.length)
                for (var i = 0; i < message.opCards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.opCards[i]);
            return writer;
        };

        /**
         * Encodes the specified HandOpGroup message, length delimited. Does not implicitly {@link Common.HandOpGroup.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.HandOpGroup
         * @static
         * @param {Common.IHandOpGroup} message HandOpGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandOpGroup.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HandOpGroup message from the specified reader or buffer.
         * @function decode
         * @memberof Common.HandOpGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.HandOpGroup} HandOpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandOpGroup.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.HandOpGroup();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.opCode = reader.int64();
                    break;
                case 2:
                    if (!(message.opCards && message.opCards.length))
                        message.opCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.opCards.push(reader.int32());
                    } else
                        message.opCards.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HandOpGroup message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Common.HandOpGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.HandOpGroup} HandOpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandOpGroup.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HandOpGroup message.
         * @function verify
         * @memberof Common.HandOpGroup
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HandOpGroup.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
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
            return null;
        };

        return HandOpGroup;
    })();

    Common.OpGroup = (function() {

        /**
         * Properties of an OpGroup.
         * @memberof Common
         * @interface IOpGroup
         * @property {number|Long|null} [opCode] OpGroup opCode
         * @property {Array.<Common.ICards>|null} [cardsList] OpGroup cardsList
         */

        /**
         * Constructs a new OpGroup.
         * @memberof Common
         * @classdesc Represents an OpGroup.
         * @implements IOpGroup
         * @constructor
         * @param {Common.IOpGroup=} [properties] Properties to set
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
         * @memberof Common.OpGroup
         * @instance
         */
        OpGroup.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OpGroup cardsList.
         * @member {Array.<Common.ICards>} cardsList
         * @memberof Common.OpGroup
         * @instance
         */
        OpGroup.prototype.cardsList = $util.emptyArray;

        /**
         * Creates a new OpGroup instance using the specified properties.
         * @function create
         * @memberof Common.OpGroup
         * @static
         * @param {Common.IOpGroup=} [properties] Properties to set
         * @returns {Common.OpGroup} OpGroup instance
         */
        OpGroup.create = function create(properties) {
            return new OpGroup(properties);
        };

        /**
         * Encodes the specified OpGroup message. Does not implicitly {@link Common.OpGroup.verify|verify} messages.
         * @function encode
         * @memberof Common.OpGroup
         * @static
         * @param {Common.IOpGroup} message OpGroup message or plain object to encode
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
                    $root.Common.Cards.encode(message.cardsList[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified OpGroup message, length delimited. Does not implicitly {@link Common.OpGroup.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.OpGroup
         * @static
         * @param {Common.IOpGroup} message OpGroup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OpGroup.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OpGroup message from the specified reader or buffer.
         * @function decode
         * @memberof Common.OpGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.OpGroup} OpGroup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OpGroup.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.OpGroup();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.opCode = reader.int64();
                    break;
                case 2:
                    if (!(message.cardsList && message.cardsList.length))
                        message.cardsList = [];
                    message.cardsList.push($root.Common.Cards.decode(reader, reader.uint32()));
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
         * @memberof Common.OpGroup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.OpGroup} OpGroup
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
         * @memberof Common.OpGroup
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
                    var error = $root.Common.Cards.verify(message.cardsList[i]);
                    if (error)
                        return "cardsList." + error;
                }
            }
            return null;
        };

        return OpGroup;
    })();

    Common.PlayerInfo = (function() {

        /**
         * Properties of a PlayerInfo.
         * @memberof Common
         * @interface IPlayerInfo
         * @property {number|null} [seatId] PlayerInfo seatId
         * @property {number|Long|null} [userId] PlayerInfo userId
         * @property {number|null} [isReady] PlayerInfo isReady
         * @property {number|null} [isAi] PlayerInfo isAi
         * @property {string|null} [strUserInfo] PlayerInfo strUserInfo
         * @property {number|Long|null} [money] PlayerInfo money
         * @property {number|null} [tingOpcode] PlayerInfo tingOpcode
         * @property {number|null} [tryTingOpcode] PlayerInfo tryTingOpcode
         * @property {number|null} [cardCount] PlayerInfo cardCount
         * @property {Array.<number>|null} [handCards] PlayerInfo handCards
         * @property {Array.<Common.IHandOpGroup>|null} [opGroups] PlayerInfo opGroups
         * @property {Array.<Common.ICard>|null} [outCards] PlayerInfo outCards
         * @property {number|null} [status] PlayerInfo status
         * @property {number|null} [huCard] PlayerInfo huCard
         * @property {string|null} [opExtend] PlayerInfo opExtend
         * @property {string|null} [huInfoList] PlayerInfo huInfoList
         * @property {number|null} [isHu] PlayerInfo isHu
         */

        /**
         * Constructs a new PlayerInfo.
         * @memberof Common
         * @classdesc Represents a PlayerInfo.
         * @implements IPlayerInfo
         * @constructor
         * @param {Common.IPlayerInfo=} [properties] Properties to set
         */
        function PlayerInfo(properties) {
            this.handCards = [];
            this.opGroups = [];
            this.outCards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerInfo seatId.
         * @member {number} seatId
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.seatId = 0;

        /**
         * PlayerInfo userId.
         * @member {number|Long} userId
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerInfo isReady.
         * @member {number} isReady
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.isReady = 0;

        /**
         * PlayerInfo isAi.
         * @member {number} isAi
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.isAi = 0;

        /**
         * PlayerInfo strUserInfo.
         * @member {string} strUserInfo
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.strUserInfo = "";

        /**
         * PlayerInfo money.
         * @member {number|Long} money
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PlayerInfo tingOpcode.
         * @member {number} tingOpcode
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.tingOpcode = 0;

        /**
         * PlayerInfo tryTingOpcode.
         * @member {number} tryTingOpcode
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.tryTingOpcode = 0;

        /**
         * PlayerInfo cardCount.
         * @member {number} cardCount
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.cardCount = 0;

        /**
         * PlayerInfo handCards.
         * @member {Array.<number>} handCards
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.handCards = $util.emptyArray;

        /**
         * PlayerInfo opGroups.
         * @member {Array.<Common.IHandOpGroup>} opGroups
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.opGroups = $util.emptyArray;

        /**
         * PlayerInfo outCards.
         * @member {Array.<Common.ICard>} outCards
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.outCards = $util.emptyArray;

        /**
         * PlayerInfo status.
         * @member {number} status
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.status = 0;

        /**
         * PlayerInfo huCard.
         * @member {number} huCard
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.huCard = 0;

        /**
         * PlayerInfo opExtend.
         * @member {string} opExtend
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.opExtend = "";

        /**
         * PlayerInfo huInfoList.
         * @member {string} huInfoList
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.huInfoList = "";

        /**
         * PlayerInfo isHu.
         * @member {number} isHu
         * @memberof Common.PlayerInfo
         * @instance
         */
        PlayerInfo.prototype.isHu = 0;

        /**
         * Creates a new PlayerInfo instance using the specified properties.
         * @function create
         * @memberof Common.PlayerInfo
         * @static
         * @param {Common.IPlayerInfo=} [properties] Properties to set
         * @returns {Common.PlayerInfo} PlayerInfo instance
         */
        PlayerInfo.create = function create(properties) {
            return new PlayerInfo(properties);
        };

        /**
         * Encodes the specified PlayerInfo message. Does not implicitly {@link Common.PlayerInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.PlayerInfo
         * @static
         * @param {Common.IPlayerInfo} message PlayerInfo message or plain object to encode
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
            if (message.strUserInfo != null && message.hasOwnProperty("strUserInfo"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.strUserInfo);
            if (message.money != null && message.hasOwnProperty("money"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.money);
            if (message.tingOpcode != null && message.hasOwnProperty("tingOpcode"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.tingOpcode);
            if (message.tryTingOpcode != null && message.hasOwnProperty("tryTingOpcode"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.tryTingOpcode);
            if (message.cardCount != null && message.hasOwnProperty("cardCount"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.cardCount);
            if (message.handCards != null && message.handCards.length)
                for (var i = 0; i < message.handCards.length; ++i)
                    writer.uint32(/* id 10, wireType 0 =*/80).int32(message.handCards[i]);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.Common.HandOpGroup.encode(message.opGroups[i], writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.outCards != null && message.outCards.length)
                for (var i = 0; i < message.outCards.length; ++i)
                    $root.Common.Card.encode(message.outCards[i], writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.status);
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.huCard);
            if (message.opExtend != null && message.hasOwnProperty("opExtend"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.opExtend);
            if (message.huInfoList != null && message.hasOwnProperty("huInfoList"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.huInfoList);
            if (message.isHu != null && message.hasOwnProperty("isHu"))
                writer.uint32(/* id 17, wireType 0 =*/136).int32(message.isHu);
            return writer;
        };

        /**
         * Encodes the specified PlayerInfo message, length delimited. Does not implicitly {@link Common.PlayerInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.PlayerInfo
         * @static
         * @param {Common.IPlayerInfo} message PlayerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.PlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.PlayerInfo} PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.PlayerInfo();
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
                    message.strUserInfo = reader.string();
                    break;
                case 6:
                    message.money = reader.int64();
                    break;
                case 7:
                    message.tingOpcode = reader.int32();
                    break;
                case 8:
                    message.tryTingOpcode = reader.int32();
                    break;
                case 9:
                    message.cardCount = reader.int32();
                    break;
                case 10:
                    if (!(message.handCards && message.handCards.length))
                        message.handCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.handCards.push(reader.int32());
                    } else
                        message.handCards.push(reader.int32());
                    break;
                case 11:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.Common.HandOpGroup.decode(reader, reader.uint32()));
                    break;
                case 12:
                    if (!(message.outCards && message.outCards.length))
                        message.outCards = [];
                    message.outCards.push($root.Common.Card.decode(reader, reader.uint32()));
                    break;
                case 13:
                    message.status = reader.int32();
                    break;
                case 14:
                    message.huCard = reader.int32();
                    break;
                case 15:
                    message.opExtend = reader.string();
                    break;
                case 16:
                    message.huInfoList = reader.string();
                    break;
                case 17:
                    message.isHu = reader.int32();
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
         * @memberof Common.PlayerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.PlayerInfo} PlayerInfo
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
         * @memberof Common.PlayerInfo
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
            if (message.strUserInfo != null && message.hasOwnProperty("strUserInfo"))
                if (!$util.isString(message.strUserInfo))
                    return "strUserInfo: string expected";
            if (message.money != null && message.hasOwnProperty("money"))
                if (!$util.isInteger(message.money) && !(message.money && $util.isInteger(message.money.low) && $util.isInteger(message.money.high)))
                    return "money: integer|Long expected";
            if (message.tingOpcode != null && message.hasOwnProperty("tingOpcode"))
                if (!$util.isInteger(message.tingOpcode))
                    return "tingOpcode: integer expected";
            if (message.tryTingOpcode != null && message.hasOwnProperty("tryTingOpcode"))
                if (!$util.isInteger(message.tryTingOpcode))
                    return "tryTingOpcode: integer expected";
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
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.Common.HandOpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.outCards != null && message.hasOwnProperty("outCards")) {
                if (!Array.isArray(message.outCards))
                    return "outCards: array expected";
                for (var i = 0; i < message.outCards.length; ++i) {
                    var error = $root.Common.Card.verify(message.outCards[i]);
                    if (error)
                        return "outCards." + error;
                }
            }
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                if (!$util.isInteger(message.huCard))
                    return "huCard: integer expected";
            if (message.opExtend != null && message.hasOwnProperty("opExtend"))
                if (!$util.isString(message.opExtend))
                    return "opExtend: string expected";
            if (message.huInfoList != null && message.hasOwnProperty("huInfoList"))
                if (!$util.isString(message.huInfoList))
                    return "huInfoList: string expected";
            if (message.isHu != null && message.hasOwnProperty("isHu"))
                if (!$util.isInteger(message.isHu))
                    return "isHu: integer expected";
            return null;
        };

        return PlayerInfo;
    })();

    Common.TimerInfo = (function() {

        /**
         * Properties of a TimerInfo.
         * @memberof Common
         * @interface ITimerInfo
         * @property {number|null} [timerId] TimerInfo timerId
         * @property {number|null} [timeout] TimerInfo timeout
         */

        /**
         * Constructs a new TimerInfo.
         * @memberof Common
         * @classdesc Represents a TimerInfo.
         * @implements ITimerInfo
         * @constructor
         * @param {Common.ITimerInfo=} [properties] Properties to set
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
         * @memberof Common.TimerInfo
         * @instance
         */
        TimerInfo.prototype.timerId = 0;

        /**
         * TimerInfo timeout.
         * @member {number} timeout
         * @memberof Common.TimerInfo
         * @instance
         */
        TimerInfo.prototype.timeout = 0;

        /**
         * Creates a new TimerInfo instance using the specified properties.
         * @function create
         * @memberof Common.TimerInfo
         * @static
         * @param {Common.ITimerInfo=} [properties] Properties to set
         * @returns {Common.TimerInfo} TimerInfo instance
         */
        TimerInfo.create = function create(properties) {
            return new TimerInfo(properties);
        };

        /**
         * Encodes the specified TimerInfo message. Does not implicitly {@link Common.TimerInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.TimerInfo
         * @static
         * @param {Common.ITimerInfo} message TimerInfo message or plain object to encode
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
         * Encodes the specified TimerInfo message, length delimited. Does not implicitly {@link Common.TimerInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.TimerInfo
         * @static
         * @param {Common.ITimerInfo} message TimerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TimerInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TimerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.TimerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.TimerInfo} TimerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TimerInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.TimerInfo();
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
         * @memberof Common.TimerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.TimerInfo} TimerInfo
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
         * @memberof Common.TimerInfo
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

    Common.RoomCfg = (function() {

        /**
         * Properties of a RoomCfg.
         * @memberof Common
         * @interface IRoomCfg
         * @property {number|null} [baseChip] RoomCfg baseChip
         * @property {number|null} [level] RoomCfg level
         * @property {number|null} [fee] RoomCfg fee
         * @property {number|null} [baseChipDi] RoomCfg baseChipDi
         * @property {number|null} [gameMode] RoomCfg gameMode
         * @property {number|null} [bugMode] RoomCfg bugMode
         */

        /**
         * Constructs a new RoomCfg.
         * @memberof Common
         * @classdesc Represents a RoomCfg.
         * @implements IRoomCfg
         * @constructor
         * @param {Common.IRoomCfg=} [properties] Properties to set
         */
        function RoomCfg(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RoomCfg baseChip.
         * @member {number} baseChip
         * @memberof Common.RoomCfg
         * @instance
         */
        RoomCfg.prototype.baseChip = 0;

        /**
         * RoomCfg level.
         * @member {number} level
         * @memberof Common.RoomCfg
         * @instance
         */
        RoomCfg.prototype.level = 0;

        /**
         * RoomCfg fee.
         * @member {number} fee
         * @memberof Common.RoomCfg
         * @instance
         */
        RoomCfg.prototype.fee = 0;

        /**
         * RoomCfg baseChipDi.
         * @member {number} baseChipDi
         * @memberof Common.RoomCfg
         * @instance
         */
        RoomCfg.prototype.baseChipDi = 0;

        /**
         * RoomCfg gameMode.
         * @member {number} gameMode
         * @memberof Common.RoomCfg
         * @instance
         */
        RoomCfg.prototype.gameMode = 0;

        /**
         * RoomCfg bugMode.
         * @member {number} bugMode
         * @memberof Common.RoomCfg
         * @instance
         */
        RoomCfg.prototype.bugMode = 0;

        /**
         * Creates a new RoomCfg instance using the specified properties.
         * @function create
         * @memberof Common.RoomCfg
         * @static
         * @param {Common.IRoomCfg=} [properties] Properties to set
         * @returns {Common.RoomCfg} RoomCfg instance
         */
        RoomCfg.create = function create(properties) {
            return new RoomCfg(properties);
        };

        /**
         * Encodes the specified RoomCfg message. Does not implicitly {@link Common.RoomCfg.verify|verify} messages.
         * @function encode
         * @memberof Common.RoomCfg
         * @static
         * @param {Common.IRoomCfg} message RoomCfg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomCfg.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.baseChip != null && message.hasOwnProperty("baseChip"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.baseChip);
            if (message.level != null && message.hasOwnProperty("level"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.level);
            if (message.fee != null && message.hasOwnProperty("fee"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.fee);
            if (message.baseChipDi != null && message.hasOwnProperty("baseChipDi"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.baseChipDi);
            if (message.gameMode != null && message.hasOwnProperty("gameMode"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.gameMode);
            if (message.bugMode != null && message.hasOwnProperty("bugMode"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.bugMode);
            return writer;
        };

        /**
         * Encodes the specified RoomCfg message, length delimited. Does not implicitly {@link Common.RoomCfg.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.RoomCfg
         * @static
         * @param {Common.IRoomCfg} message RoomCfg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomCfg.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RoomCfg message from the specified reader or buffer.
         * @function decode
         * @memberof Common.RoomCfg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.RoomCfg} RoomCfg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomCfg.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.RoomCfg();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.baseChip = reader.int32();
                    break;
                case 2:
                    message.level = reader.int32();
                    break;
                case 3:
                    message.fee = reader.int32();
                    break;
                case 4:
                    message.baseChipDi = reader.int32();
                    break;
                case 5:
                    message.gameMode = reader.int32();
                    break;
                case 6:
                    message.bugMode = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RoomCfg message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Common.RoomCfg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.RoomCfg} RoomCfg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomCfg.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RoomCfg message.
         * @function verify
         * @memberof Common.RoomCfg
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RoomCfg.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.baseChip != null && message.hasOwnProperty("baseChip"))
                if (!$util.isInteger(message.baseChip))
                    return "baseChip: integer expected";
            if (message.level != null && message.hasOwnProperty("level"))
                if (!$util.isInteger(message.level))
                    return "level: integer expected";
            if (message.fee != null && message.hasOwnProperty("fee"))
                if (!$util.isInteger(message.fee))
                    return "fee: integer expected";
            if (message.baseChipDi != null && message.hasOwnProperty("baseChipDi"))
                if (!$util.isInteger(message.baseChipDi))
                    return "baseChipDi: integer expected";
            if (message.gameMode != null && message.hasOwnProperty("gameMode"))
                if (!$util.isInteger(message.gameMode))
                    return "gameMode: integer expected";
            if (message.bugMode != null && message.hasOwnProperty("bugMode"))
                if (!$util.isInteger(message.bugMode))
                    return "bugMode: integer expected";
            return null;
        };

        return RoomCfg;
    })();

    Common.GameInfo = (function() {

        /**
         * Properties of a GameInfo.
         * @memberof Common
         * @interface IGameInfo
         * @property {number|null} [bankSeatId] GameInfo bankSeatId
         * @property {Array.<number>|null} [dices] GameInfo dices
         * @property {number|null} [remainCardCount] GameInfo remainCardCount
         * @property {Array.<Common.ITimerInfo>|null} [timerInfoList] GameInfo timerInfoList
         * @property {number|null} [mySeatId] GameInfo mySeatId
         * @property {number|null} [totalCardCount] GameInfo totalCardCount
         * @property {Array.<number>|null} [fanGangPai] GameInfo fanGangPai
         * @property {string|null} [extendInfo] GameInfo extendInfo
         */

        /**
         * Constructs a new GameInfo.
         * @memberof Common
         * @classdesc Represents a GameInfo.
         * @implements IGameInfo
         * @constructor
         * @param {Common.IGameInfo=} [properties] Properties to set
         */
        function GameInfo(properties) {
            this.dices = [];
            this.timerInfoList = [];
            this.fanGangPai = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GameInfo bankSeatId.
         * @member {number} bankSeatId
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.bankSeatId = 0;

        /**
         * GameInfo dices.
         * @member {Array.<number>} dices
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.dices = $util.emptyArray;

        /**
         * GameInfo remainCardCount.
         * @member {number} remainCardCount
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.remainCardCount = 0;

        /**
         * GameInfo timerInfoList.
         * @member {Array.<Common.ITimerInfo>} timerInfoList
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.timerInfoList = $util.emptyArray;

        /**
         * GameInfo mySeatId.
         * @member {number} mySeatId
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.mySeatId = 0;

        /**
         * GameInfo totalCardCount.
         * @member {number} totalCardCount
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.totalCardCount = 0;

        /**
         * GameInfo fanGangPai.
         * @member {Array.<number>} fanGangPai
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.fanGangPai = $util.emptyArray;

        /**
         * GameInfo extendInfo.
         * @member {string} extendInfo
         * @memberof Common.GameInfo
         * @instance
         */
        GameInfo.prototype.extendInfo = "";

        /**
         * Creates a new GameInfo instance using the specified properties.
         * @function create
         * @memberof Common.GameInfo
         * @static
         * @param {Common.IGameInfo=} [properties] Properties to set
         * @returns {Common.GameInfo} GameInfo instance
         */
        GameInfo.create = function create(properties) {
            return new GameInfo(properties);
        };

        /**
         * Encodes the specified GameInfo message. Does not implicitly {@link Common.GameInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.GameInfo
         * @static
         * @param {Common.IGameInfo} message GameInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.bankSeatId);
            if (message.dices != null && message.dices.length)
                for (var i = 0; i < message.dices.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dices[i]);
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.remainCardCount);
            if (message.timerInfoList != null && message.timerInfoList.length)
                for (var i = 0; i < message.timerInfoList.length; ++i)
                    $root.Common.TimerInfo.encode(message.timerInfoList[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.mySeatId != null && message.hasOwnProperty("mySeatId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.mySeatId);
            if (message.totalCardCount != null && message.hasOwnProperty("totalCardCount"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.totalCardCount);
            if (message.fanGangPai != null && message.fanGangPai.length)
                for (var i = 0; i < message.fanGangPai.length; ++i)
                    writer.uint32(/* id 7, wireType 0 =*/56).int32(message.fanGangPai[i]);
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.extendInfo);
            return writer;
        };

        /**
         * Encodes the specified GameInfo message, length delimited. Does not implicitly {@link Common.GameInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.GameInfo
         * @static
         * @param {Common.IGameInfo} message GameInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GameInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.GameInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.GameInfo} GameInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.GameInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.bankSeatId = reader.int32();
                    break;
                case 2:
                    if (!(message.dices && message.dices.length))
                        message.dices = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.dices.push(reader.int32());
                    } else
                        message.dices.push(reader.int32());
                    break;
                case 3:
                    message.remainCardCount = reader.int32();
                    break;
                case 4:
                    if (!(message.timerInfoList && message.timerInfoList.length))
                        message.timerInfoList = [];
                    message.timerInfoList.push($root.Common.TimerInfo.decode(reader, reader.uint32()));
                    break;
                case 5:
                    message.mySeatId = reader.int32();
                    break;
                case 6:
                    message.totalCardCount = reader.int32();
                    break;
                case 7:
                    if (!(message.fanGangPai && message.fanGangPai.length))
                        message.fanGangPai = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.fanGangPai.push(reader.int32());
                    } else
                        message.fanGangPai.push(reader.int32());
                    break;
                case 8:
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
         * Decodes a GameInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Common.GameInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.GameInfo} GameInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GameInfo message.
         * @function verify
         * @memberof Common.GameInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GameInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                if (!$util.isInteger(message.bankSeatId))
                    return "bankSeatId: integer expected";
            if (message.dices != null && message.hasOwnProperty("dices")) {
                if (!Array.isArray(message.dices))
                    return "dices: array expected";
                for (var i = 0; i < message.dices.length; ++i)
                    if (!$util.isInteger(message.dices[i]))
                        return "dices: integer[] expected";
            }
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                if (!$util.isInteger(message.remainCardCount))
                    return "remainCardCount: integer expected";
            if (message.timerInfoList != null && message.hasOwnProperty("timerInfoList")) {
                if (!Array.isArray(message.timerInfoList))
                    return "timerInfoList: array expected";
                for (var i = 0; i < message.timerInfoList.length; ++i) {
                    var error = $root.Common.TimerInfo.verify(message.timerInfoList[i]);
                    if (error)
                        return "timerInfoList." + error;
                }
            }
            if (message.mySeatId != null && message.hasOwnProperty("mySeatId"))
                if (!$util.isInteger(message.mySeatId))
                    return "mySeatId: integer expected";
            if (message.totalCardCount != null && message.hasOwnProperty("totalCardCount"))
                if (!$util.isInteger(message.totalCardCount))
                    return "totalCardCount: integer expected";
            if (message.fanGangPai != null && message.hasOwnProperty("fanGangPai")) {
                if (!Array.isArray(message.fanGangPai))
                    return "fanGangPai: array expected";
                for (var i = 0; i < message.fanGangPai.length; ++i)
                    if (!$util.isInteger(message.fanGangPai[i]))
                        return "fanGangPai: integer[] expected";
            }
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            return null;
        };

        return GameInfo;
    })();

    Common.RoomInfo = (function() {

        /**
         * Properties of a RoomInfo.
         * @memberof Common
         * @interface IRoomInfo
         * @property {Common.IRoomCfg|null} [roomCfg] RoomInfo roomCfg
         * @property {Common.IGameInfo|null} [gameInfo] RoomInfo gameInfo
         */

        /**
         * Constructs a new RoomInfo.
         * @memberof Common
         * @classdesc Represents a RoomInfo.
         * @implements IRoomInfo
         * @constructor
         * @param {Common.IRoomInfo=} [properties] Properties to set
         */
        function RoomInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RoomInfo roomCfg.
         * @member {Common.IRoomCfg|null|undefined} roomCfg
         * @memberof Common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.roomCfg = null;

        /**
         * RoomInfo gameInfo.
         * @member {Common.IGameInfo|null|undefined} gameInfo
         * @memberof Common.RoomInfo
         * @instance
         */
        RoomInfo.prototype.gameInfo = null;

        /**
         * Creates a new RoomInfo instance using the specified properties.
         * @function create
         * @memberof Common.RoomInfo
         * @static
         * @param {Common.IRoomInfo=} [properties] Properties to set
         * @returns {Common.RoomInfo} RoomInfo instance
         */
        RoomInfo.create = function create(properties) {
            return new RoomInfo(properties);
        };

        /**
         * Encodes the specified RoomInfo message. Does not implicitly {@link Common.RoomInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.RoomInfo
         * @static
         * @param {Common.IRoomInfo} message RoomInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomCfg != null && message.hasOwnProperty("roomCfg"))
                $root.Common.RoomCfg.encode(message.roomCfg, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.gameInfo != null && message.hasOwnProperty("gameInfo"))
                $root.Common.GameInfo.encode(message.gameInfo, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified RoomInfo message, length delimited. Does not implicitly {@link Common.RoomInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.RoomInfo
         * @static
         * @param {Common.IRoomInfo} message RoomInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RoomInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.RoomInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.RoomInfo} RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.RoomInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomCfg = $root.Common.RoomCfg.decode(reader, reader.uint32());
                    break;
                case 2:
                    message.gameInfo = $root.Common.GameInfo.decode(reader, reader.uint32());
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
         * @memberof Common.RoomInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.RoomInfo} RoomInfo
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
         * @memberof Common.RoomInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RoomInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomCfg != null && message.hasOwnProperty("roomCfg")) {
                var error = $root.Common.RoomCfg.verify(message.roomCfg);
                if (error)
                    return "roomCfg." + error;
            }
            if (message.gameInfo != null && message.hasOwnProperty("gameInfo")) {
                var error = $root.Common.GameInfo.verify(message.gameInfo);
                if (error)
                    return "gameInfo." + error;
            }
            return null;
        };

        return RoomInfo;
    })();

    Common.OnceSettleMoney = (function() {

        /**
         * Properties of an OnceSettleMoney.
         * @memberof Common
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
         * @property {Array.<Common.IFanInfo>|null} [fanInfo] OnceSettleMoney fanInfo
         * @property {string|null} [name] OnceSettleMoney name
         * @property {number|null} [isTing] OnceSettleMoney isTing
         */

        /**
         * Constructs a new OnceSettleMoney.
         * @memberof Common
         * @classdesc Represents an OnceSettleMoney.
         * @implements IOnceSettleMoney
         * @constructor
         * @param {Common.IOnceSettleMoney=} [properties] Properties to set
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
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.seatId = 0;

        /**
         * OnceSettleMoney userId.
         * @member {number|Long} userId
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OnceSettleMoney money.
         * @member {number|Long} money
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.money = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OnceSettleMoney winMoney.
         * @member {number|Long} winMoney
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.winMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OnceSettleMoney p2pMoney.
         * @member {Array.<number|Long>} p2pMoney
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.p2pMoney = $util.emptyArray;

        /**
         * OnceSettleMoney isBroked.
         * @member {number} isBroked
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.isBroked = 0;

        /**
         * OnceSettleMoney isLessWin.
         * @member {number} isLessWin
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.isLessWin = 0;

        /**
         * OnceSettleMoney fan.
         * @member {number} fan
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.fan = 0;

        /**
         * OnceSettleMoney bei.
         * @member {number} bei
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.bei = 0;

        /**
         * OnceSettleMoney fanInfo.
         * @member {Array.<Common.IFanInfo>} fanInfo
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.fanInfo = $util.emptyArray;

        /**
         * OnceSettleMoney name.
         * @member {string} name
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.name = "";

        /**
         * OnceSettleMoney isTing.
         * @member {number} isTing
         * @memberof Common.OnceSettleMoney
         * @instance
         */
        OnceSettleMoney.prototype.isTing = 0;

        /**
         * Creates a new OnceSettleMoney instance using the specified properties.
         * @function create
         * @memberof Common.OnceSettleMoney
         * @static
         * @param {Common.IOnceSettleMoney=} [properties] Properties to set
         * @returns {Common.OnceSettleMoney} OnceSettleMoney instance
         */
        OnceSettleMoney.create = function create(properties) {
            return new OnceSettleMoney(properties);
        };

        /**
         * Encodes the specified OnceSettleMoney message. Does not implicitly {@link Common.OnceSettleMoney.verify|verify} messages.
         * @function encode
         * @memberof Common.OnceSettleMoney
         * @static
         * @param {Common.IOnceSettleMoney} message OnceSettleMoney message or plain object to encode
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
                    $root.Common.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
            if (message.name != null && message.hasOwnProperty("name"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.name);
            if (message.isTing != null && message.hasOwnProperty("isTing"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.isTing);
            return writer;
        };

        /**
         * Encodes the specified OnceSettleMoney message, length delimited. Does not implicitly {@link Common.OnceSettleMoney.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.OnceSettleMoney
         * @static
         * @param {Common.IOnceSettleMoney} message OnceSettleMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OnceSettleMoney.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OnceSettleMoney message from the specified reader or buffer.
         * @function decode
         * @memberof Common.OnceSettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.OnceSettleMoney} OnceSettleMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OnceSettleMoney.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.OnceSettleMoney();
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
                    message.fanInfo.push($root.Common.FanInfo.decode(reader, reader.uint32()));
                    break;
                case 11:
                    message.name = reader.string();
                    break;
                case 12:
                    message.isTing = reader.int32();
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
         * @memberof Common.OnceSettleMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.OnceSettleMoney} OnceSettleMoney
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
         * @memberof Common.OnceSettleMoney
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
                    var error = $root.Common.FanInfo.verify(message.fanInfo[i]);
                    if (error)
                        return "fanInfo." + error;
                }
            }
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.isTing != null && message.hasOwnProperty("isTing"))
                if (!$util.isInteger(message.isTing))
                    return "isTing: integer expected";
            return null;
        };

        return OnceSettleMoney;
    })();

    Common.GameState = (function() {

        /**
         * Properties of a GameState.
         * @memberof Common
         * @interface IGameState
         * @property {number|null} [state] GameState state
         * @property {Array.<number>|null} [yongPaiData] GameState yongPaiData
         */

        /**
         * Constructs a new GameState.
         * @memberof Common
         * @classdesc Represents a GameState.
         * @implements IGameState
         * @constructor
         * @param {Common.IGameState=} [properties] Properties to set
         */
        function GameState(properties) {
            this.yongPaiData = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GameState state.
         * @member {number} state
         * @memberof Common.GameState
         * @instance
         */
        GameState.prototype.state = 0;

        /**
         * GameState yongPaiData.
         * @member {Array.<number>} yongPaiData
         * @memberof Common.GameState
         * @instance
         */
        GameState.prototype.yongPaiData = $util.emptyArray;

        /**
         * Creates a new GameState instance using the specified properties.
         * @function create
         * @memberof Common.GameState
         * @static
         * @param {Common.IGameState=} [properties] Properties to set
         * @returns {Common.GameState} GameState instance
         */
        GameState.create = function create(properties) {
            return new GameState(properties);
        };

        /**
         * Encodes the specified GameState message. Does not implicitly {@link Common.GameState.verify|verify} messages.
         * @function encode
         * @memberof Common.GameState
         * @static
         * @param {Common.IGameState} message GameState message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameState.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.state != null && message.hasOwnProperty("state"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
            if (message.yongPaiData != null && message.yongPaiData.length)
                for (var i = 0; i < message.yongPaiData.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.yongPaiData[i]);
            return writer;
        };

        /**
         * Encodes the specified GameState message, length delimited. Does not implicitly {@link Common.GameState.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.GameState
         * @static
         * @param {Common.IGameState} message GameState message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GameState.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GameState message from the specified reader or buffer.
         * @function decode
         * @memberof Common.GameState
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.GameState} GameState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameState.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.GameState();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.state = reader.int32();
                    break;
                case 2:
                    if (!(message.yongPaiData && message.yongPaiData.length))
                        message.yongPaiData = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.yongPaiData.push(reader.int32());
                    } else
                        message.yongPaiData.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GameState message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Common.GameState
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.GameState} GameState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GameState.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GameState message.
         * @function verify
         * @memberof Common.GameState
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GameState.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.state != null && message.hasOwnProperty("state"))
                if (!$util.isInteger(message.state))
                    return "state: integer expected";
            if (message.yongPaiData != null && message.hasOwnProperty("yongPaiData")) {
                if (!Array.isArray(message.yongPaiData))
                    return "yongPaiData: array expected";
                for (var i = 0; i < message.yongPaiData.length; ++i)
                    if (!$util.isInteger(message.yongPaiData[i]))
                        return "yongPaiData: integer[] expected";
            }
            return null;
        };

        return GameState;
    })();

    Common.HuSeatInfo = (function() {

        /**
         * Properties of a HuSeatInfo.
         * @memberof Common
         * @interface IHuSeatInfo
         * @property {number|null} [paoSeatId] HuSeatInfo paoSeatId
         * @property {Array.<number>|null} [huSeatList] HuSeatInfo huSeatList
         */

        /**
         * Constructs a new HuSeatInfo.
         * @memberof Common
         * @classdesc Represents a HuSeatInfo.
         * @implements IHuSeatInfo
         * @constructor
         * @param {Common.IHuSeatInfo=} [properties] Properties to set
         */
        function HuSeatInfo(properties) {
            this.huSeatList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuSeatInfo paoSeatId.
         * @member {number} paoSeatId
         * @memberof Common.HuSeatInfo
         * @instance
         */
        HuSeatInfo.prototype.paoSeatId = 0;

        /**
         * HuSeatInfo huSeatList.
         * @member {Array.<number>} huSeatList
         * @memberof Common.HuSeatInfo
         * @instance
         */
        HuSeatInfo.prototype.huSeatList = $util.emptyArray;

        /**
         * Creates a new HuSeatInfo instance using the specified properties.
         * @function create
         * @memberof Common.HuSeatInfo
         * @static
         * @param {Common.IHuSeatInfo=} [properties] Properties to set
         * @returns {Common.HuSeatInfo} HuSeatInfo instance
         */
        HuSeatInfo.create = function create(properties) {
            return new HuSeatInfo(properties);
        };

        /**
         * Encodes the specified HuSeatInfo message. Does not implicitly {@link Common.HuSeatInfo.verify|verify} messages.
         * @function encode
         * @memberof Common.HuSeatInfo
         * @static
         * @param {Common.IHuSeatInfo} message HuSeatInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuSeatInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.paoSeatId);
            if (message.huSeatList != null && message.huSeatList.length)
                for (var i = 0; i < message.huSeatList.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.huSeatList[i]);
            return writer;
        };

        /**
         * Encodes the specified HuSeatInfo message, length delimited. Does not implicitly {@link Common.HuSeatInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Common.HuSeatInfo
         * @static
         * @param {Common.IHuSeatInfo} message HuSeatInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuSeatInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuSeatInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Common.HuSeatInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Common.HuSeatInfo} HuSeatInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuSeatInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Common.HuSeatInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.paoSeatId = reader.int32();
                    break;
                case 2:
                    if (!(message.huSeatList && message.huSeatList.length))
                        message.huSeatList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.huSeatList.push(reader.int32());
                    } else
                        message.huSeatList.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuSeatInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Common.HuSeatInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Common.HuSeatInfo} HuSeatInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuSeatInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuSeatInfo message.
         * @function verify
         * @memberof Common.HuSeatInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuSeatInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                if (!$util.isInteger(message.paoSeatId))
                    return "paoSeatId: integer expected";
            if (message.huSeatList != null && message.hasOwnProperty("huSeatList")) {
                if (!Array.isArray(message.huSeatList))
                    return "huSeatList: array expected";
                for (var i = 0; i < message.huSeatList.length; ++i)
                    if (!$util.isInteger(message.huSeatList[i]))
                        return "huSeatList: integer[] expected";
            }
            return null;
        };

        return HuSeatInfo;
    })();

    return Common;
})();

$root.Game = (function() {

    /**
     * Namespace Game.
     * @exports Game
     * @namespace
     */
    var Game = {};

    Game.UserLoginRoom = (function() {

        /**
         * Properties of a UserLoginRoom.
         * @memberof Game
         * @interface IUserLoginRoom
         * @property {Common.IRoomInfo|null} [roomInfo] UserLoginRoom roomInfo
         * @property {Array.<Common.IPlayerInfo>|null} [playerList] UserLoginRoom playerList
         */

        /**
         * Constructs a new UserLoginRoom.
         * @memberof Game
         * @classdesc Represents a UserLoginRoom.
         * @implements IUserLoginRoom
         * @constructor
         * @param {Game.IUserLoginRoom=} [properties] Properties to set
         */
        function UserLoginRoom(properties) {
            this.playerList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserLoginRoom roomInfo.
         * @member {Common.IRoomInfo|null|undefined} roomInfo
         * @memberof Game.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.roomInfo = null;

        /**
         * UserLoginRoom playerList.
         * @member {Array.<Common.IPlayerInfo>} playerList
         * @memberof Game.UserLoginRoom
         * @instance
         */
        UserLoginRoom.prototype.playerList = $util.emptyArray;

        /**
         * Creates a new UserLoginRoom instance using the specified properties.
         * @function create
         * @memberof Game.UserLoginRoom
         * @static
         * @param {Game.IUserLoginRoom=} [properties] Properties to set
         * @returns {Game.UserLoginRoom} UserLoginRoom instance
         */
        UserLoginRoom.create = function create(properties) {
            return new UserLoginRoom(properties);
        };

        /**
         * Encodes the specified UserLoginRoom message. Does not implicitly {@link Game.UserLoginRoom.verify|verify} messages.
         * @function encode
         * @memberof Game.UserLoginRoom
         * @static
         * @param {Game.IUserLoginRoom} message UserLoginRoom message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginRoom.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomInfo != null && message.hasOwnProperty("roomInfo"))
                $root.Common.RoomInfo.encode(message.roomInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.playerList != null && message.playerList.length)
                for (var i = 0; i < message.playerList.length; ++i)
                    $root.Common.PlayerInfo.encode(message.playerList[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified UserLoginRoom message, length delimited. Does not implicitly {@link Game.UserLoginRoom.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserLoginRoom
         * @static
         * @param {Game.IUserLoginRoom} message UserLoginRoom message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginRoom.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserLoginRoom message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserLoginRoom
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserLoginRoom} UserLoginRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginRoom.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserLoginRoom();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomInfo = $root.Common.RoomInfo.decode(reader, reader.uint32());
                    break;
                case 2:
                    if (!(message.playerList && message.playerList.length))
                        message.playerList = [];
                    message.playerList.push($root.Common.PlayerInfo.decode(reader, reader.uint32()));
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
         * @memberof Game.UserLoginRoom
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserLoginRoom} UserLoginRoom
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
         * @memberof Game.UserLoginRoom
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserLoginRoom.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomInfo != null && message.hasOwnProperty("roomInfo")) {
                var error = $root.Common.RoomInfo.verify(message.roomInfo);
                if (error)
                    return "roomInfo." + error;
            }
            if (message.playerList != null && message.hasOwnProperty("playerList")) {
                if (!Array.isArray(message.playerList))
                    return "playerList: array expected";
                for (var i = 0; i < message.playerList.length; ++i) {
                    var error = $root.Common.PlayerInfo.verify(message.playerList[i]);
                    if (error)
                        return "playerList." + error;
                }
            }
            return null;
        };

        return UserLoginRoom;
    })();

    Game.FixBanker = (function() {

        /**
         * Properties of a FixBanker.
         * @memberof Game
         * @interface IFixBanker
         * @property {number|null} [bankSeatId] FixBanker bankSeatId
         * @property {number|null} [remainCardNum] FixBanker remainCardNum
         * @property {number|null} [fengStatus] FixBanker fengStatus
         * @property {number|null} [sequenceBanker] FixBanker sequenceBanker
         */

        /**
         * Constructs a new FixBanker.
         * @memberof Game
         * @classdesc Represents a FixBanker.
         * @implements IFixBanker
         * @constructor
         * @param {Game.IFixBanker=} [properties] Properties to set
         */
        function FixBanker(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FixBanker bankSeatId.
         * @member {number} bankSeatId
         * @memberof Game.FixBanker
         * @instance
         */
        FixBanker.prototype.bankSeatId = 0;

        /**
         * FixBanker remainCardNum.
         * @member {number} remainCardNum
         * @memberof Game.FixBanker
         * @instance
         */
        FixBanker.prototype.remainCardNum = 0;

        /**
         * FixBanker fengStatus.
         * @member {number} fengStatus
         * @memberof Game.FixBanker
         * @instance
         */
        FixBanker.prototype.fengStatus = 0;

        /**
         * FixBanker sequenceBanker.
         * @member {number} sequenceBanker
         * @memberof Game.FixBanker
         * @instance
         */
        FixBanker.prototype.sequenceBanker = 0;

        /**
         * Creates a new FixBanker instance using the specified properties.
         * @function create
         * @memberof Game.FixBanker
         * @static
         * @param {Game.IFixBanker=} [properties] Properties to set
         * @returns {Game.FixBanker} FixBanker instance
         */
        FixBanker.create = function create(properties) {
            return new FixBanker(properties);
        };

        /**
         * Encodes the specified FixBanker message. Does not implicitly {@link Game.FixBanker.verify|verify} messages.
         * @function encode
         * @memberof Game.FixBanker
         * @static
         * @param {Game.IFixBanker} message FixBanker message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FixBanker.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.bankSeatId);
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.remainCardNum);
            if (message.fengStatus != null && message.hasOwnProperty("fengStatus"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.fengStatus);
            if (message.sequenceBanker != null && message.hasOwnProperty("sequenceBanker"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.sequenceBanker);
            return writer;
        };

        /**
         * Encodes the specified FixBanker message, length delimited. Does not implicitly {@link Game.FixBanker.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FixBanker
         * @static
         * @param {Game.IFixBanker} message FixBanker message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FixBanker.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FixBanker message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FixBanker
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FixBanker} FixBanker
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FixBanker.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FixBanker();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.bankSeatId = reader.int32();
                    break;
                case 2:
                    message.remainCardNum = reader.int32();
                    break;
                case 3:
                    message.fengStatus = reader.int32();
                    break;
                case 4:
                    message.sequenceBanker = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FixBanker message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.FixBanker
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FixBanker} FixBanker
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FixBanker.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FixBanker message.
         * @function verify
         * @memberof Game.FixBanker
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FixBanker.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                if (!$util.isInteger(message.bankSeatId))
                    return "bankSeatId: integer expected";
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                if (!$util.isInteger(message.remainCardNum))
                    return "remainCardNum: integer expected";
            if (message.fengStatus != null && message.hasOwnProperty("fengStatus"))
                if (!$util.isInteger(message.fengStatus))
                    return "fengStatus: integer expected";
            if (message.sequenceBanker != null && message.hasOwnProperty("sequenceBanker"))
                if (!$util.isInteger(message.sequenceBanker))
                    return "sequenceBanker: integer expected";
            return null;
        };

        return FixBanker;
    })();

    Game.QuanfengInfo = (function() {

        /**
         * Properties of a QuanfengInfo.
         * @memberof Game
         * @interface IQuanfengInfo
         * @property {number|null} [quan] QuanfengInfo quan
         * @property {number|null} [ju] QuanfengInfo ju
         */

        /**
         * Constructs a new QuanfengInfo.
         * @memberof Game
         * @classdesc Represents a QuanfengInfo.
         * @implements IQuanfengInfo
         * @constructor
         * @param {Game.IQuanfengInfo=} [properties] Properties to set
         */
        function QuanfengInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QuanfengInfo quan.
         * @member {number} quan
         * @memberof Game.QuanfengInfo
         * @instance
         */
        QuanfengInfo.prototype.quan = 0;

        /**
         * QuanfengInfo ju.
         * @member {number} ju
         * @memberof Game.QuanfengInfo
         * @instance
         */
        QuanfengInfo.prototype.ju = 0;

        /**
         * Creates a new QuanfengInfo instance using the specified properties.
         * @function create
         * @memberof Game.QuanfengInfo
         * @static
         * @param {Game.IQuanfengInfo=} [properties] Properties to set
         * @returns {Game.QuanfengInfo} QuanfengInfo instance
         */
        QuanfengInfo.create = function create(properties) {
            return new QuanfengInfo(properties);
        };

        /**
         * Encodes the specified QuanfengInfo message. Does not implicitly {@link Game.QuanfengInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.QuanfengInfo
         * @static
         * @param {Game.IQuanfengInfo} message QuanfengInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuanfengInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.quan != null && message.hasOwnProperty("quan"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.quan);
            if (message.ju != null && message.hasOwnProperty("ju"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ju);
            return writer;
        };

        /**
         * Encodes the specified QuanfengInfo message, length delimited. Does not implicitly {@link Game.QuanfengInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.QuanfengInfo
         * @static
         * @param {Game.IQuanfengInfo} message QuanfengInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuanfengInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QuanfengInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.QuanfengInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.QuanfengInfo} QuanfengInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuanfengInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.QuanfengInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.quan = reader.int32();
                    break;
                case 2:
                    message.ju = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QuanfengInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.QuanfengInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.QuanfengInfo} QuanfengInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuanfengInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuanfengInfo message.
         * @function verify
         * @memberof Game.QuanfengInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuanfengInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.quan != null && message.hasOwnProperty("quan"))
                if (!$util.isInteger(message.quan))
                    return "quan: integer expected";
            if (message.ju != null && message.hasOwnProperty("ju"))
                if (!$util.isInteger(message.ju))
                    return "ju: integer expected";
            return null;
        };

        return QuanfengInfo;
    })();

    Game.SubDiceInfo = (function() {

        /**
         * Properties of a SubDiceInfo.
         * @memberof Game
         * @interface ISubDiceInfo
         * @property {number|null} [seatId] SubDiceInfo seatId
         * @property {Array.<number>|null} [dices] SubDiceInfo dices
         * @property {number|null} [totlePoint] SubDiceInfo totlePoint
         */

        /**
         * Constructs a new SubDiceInfo.
         * @memberof Game
         * @classdesc Represents a SubDiceInfo.
         * @implements ISubDiceInfo
         * @constructor
         * @param {Game.ISubDiceInfo=} [properties] Properties to set
         */
        function SubDiceInfo(properties) {
            this.dices = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SubDiceInfo seatId.
         * @member {number} seatId
         * @memberof Game.SubDiceInfo
         * @instance
         */
        SubDiceInfo.prototype.seatId = 0;

        /**
         * SubDiceInfo dices.
         * @member {Array.<number>} dices
         * @memberof Game.SubDiceInfo
         * @instance
         */
        SubDiceInfo.prototype.dices = $util.emptyArray;

        /**
         * SubDiceInfo totlePoint.
         * @member {number} totlePoint
         * @memberof Game.SubDiceInfo
         * @instance
         */
        SubDiceInfo.prototype.totlePoint = 0;

        /**
         * Creates a new SubDiceInfo instance using the specified properties.
         * @function create
         * @memberof Game.SubDiceInfo
         * @static
         * @param {Game.ISubDiceInfo=} [properties] Properties to set
         * @returns {Game.SubDiceInfo} SubDiceInfo instance
         */
        SubDiceInfo.create = function create(properties) {
            return new SubDiceInfo(properties);
        };

        /**
         * Encodes the specified SubDiceInfo message. Does not implicitly {@link Game.SubDiceInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.SubDiceInfo
         * @static
         * @param {Game.ISubDiceInfo} message SubDiceInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SubDiceInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.dices != null && message.dices.length)
                for (var i = 0; i < message.dices.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dices[i]);
            if (message.totlePoint != null && message.hasOwnProperty("totlePoint"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.totlePoint);
            return writer;
        };

        /**
         * Encodes the specified SubDiceInfo message, length delimited. Does not implicitly {@link Game.SubDiceInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SubDiceInfo
         * @static
         * @param {Game.ISubDiceInfo} message SubDiceInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SubDiceInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SubDiceInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SubDiceInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SubDiceInfo} SubDiceInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SubDiceInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SubDiceInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    if (!(message.dices && message.dices.length))
                        message.dices = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.dices.push(reader.int32());
                    } else
                        message.dices.push(reader.int32());
                    break;
                case 3:
                    message.totlePoint = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SubDiceInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SubDiceInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SubDiceInfo} SubDiceInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SubDiceInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SubDiceInfo message.
         * @function verify
         * @memberof Game.SubDiceInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SubDiceInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.dices != null && message.hasOwnProperty("dices")) {
                if (!Array.isArray(message.dices))
                    return "dices: array expected";
                for (var i = 0; i < message.dices.length; ++i)
                    if (!$util.isInteger(message.dices[i]))
                        return "dices: integer[] expected";
            }
            if (message.totlePoint != null && message.hasOwnProperty("totlePoint"))
                if (!$util.isInteger(message.totlePoint))
                    return "totlePoint: integer expected";
            return null;
        };

        return SubDiceInfo;
    })();

    Game.RollDice = (function() {

        /**
         * Properties of a RollDice.
         * @memberof Game
         * @interface IRollDice
         * @property {Array.<Game.ISubDiceInfo>|null} [diceInfo] RollDice diceInfo
         */

        /**
         * Constructs a new RollDice.
         * @memberof Game
         * @classdesc Represents a RollDice.
         * @implements IRollDice
         * @constructor
         * @param {Game.IRollDice=} [properties] Properties to set
         */
        function RollDice(properties) {
            this.diceInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RollDice diceInfo.
         * @member {Array.<Game.ISubDiceInfo>} diceInfo
         * @memberof Game.RollDice
         * @instance
         */
        RollDice.prototype.diceInfo = $util.emptyArray;

        /**
         * Creates a new RollDice instance using the specified properties.
         * @function create
         * @memberof Game.RollDice
         * @static
         * @param {Game.IRollDice=} [properties] Properties to set
         * @returns {Game.RollDice} RollDice instance
         */
        RollDice.create = function create(properties) {
            return new RollDice(properties);
        };

        /**
         * Encodes the specified RollDice message. Does not implicitly {@link Game.RollDice.verify|verify} messages.
         * @function encode
         * @memberof Game.RollDice
         * @static
         * @param {Game.IRollDice} message RollDice message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RollDice.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.diceInfo != null && message.diceInfo.length)
                for (var i = 0; i < message.diceInfo.length; ++i)
                    $root.Game.SubDiceInfo.encode(message.diceInfo[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified RollDice message, length delimited. Does not implicitly {@link Game.RollDice.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.RollDice
         * @static
         * @param {Game.IRollDice} message RollDice message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RollDice.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RollDice message from the specified reader or buffer.
         * @function decode
         * @memberof Game.RollDice
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.RollDice} RollDice
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RollDice.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.RollDice();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.diceInfo && message.diceInfo.length))
                        message.diceInfo = [];
                    message.diceInfo.push($root.Game.SubDiceInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RollDice message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.RollDice
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.RollDice} RollDice
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RollDice.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RollDice message.
         * @function verify
         * @memberof Game.RollDice
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RollDice.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.diceInfo != null && message.hasOwnProperty("diceInfo")) {
                if (!Array.isArray(message.diceInfo))
                    return "diceInfo: array expected";
                for (var i = 0; i < message.diceInfo.length; ++i) {
                    var error = $root.Game.SubDiceInfo.verify(message.diceInfo[i]);
                    if (error)
                        return "diceInfo." + error;
                }
            }
            return null;
        };

        return RollDice;
    })();

    Game.DealCard = (function() {

        /**
         * Properties of a DealCard.
         * @memberof Game
         * @interface IDealCard
         * @property {Array.<number>|null} [cards] DealCard cards
         * @property {Array.<number>|null} [cardsCount] DealCard cardsCount
         * @property {number|null} [remainCardsCount] DealCard remainCardsCount
         */

        /**
         * Constructs a new DealCard.
         * @memberof Game
         * @classdesc Represents a DealCard.
         * @implements IDealCard
         * @constructor
         * @param {Game.IDealCard=} [properties] Properties to set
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
         * @memberof Game.DealCard
         * @instance
         */
        DealCard.prototype.cards = $util.emptyArray;

        /**
         * DealCard cardsCount.
         * @member {Array.<number>} cardsCount
         * @memberof Game.DealCard
         * @instance
         */
        DealCard.prototype.cardsCount = $util.emptyArray;

        /**
         * DealCard remainCardsCount.
         * @member {number} remainCardsCount
         * @memberof Game.DealCard
         * @instance
         */
        DealCard.prototype.remainCardsCount = 0;

        /**
         * Creates a new DealCard instance using the specified properties.
         * @function create
         * @memberof Game.DealCard
         * @static
         * @param {Game.IDealCard=} [properties] Properties to set
         * @returns {Game.DealCard} DealCard instance
         */
        DealCard.create = function create(properties) {
            return new DealCard(properties);
        };

        /**
         * Encodes the specified DealCard message. Does not implicitly {@link Game.DealCard.verify|verify} messages.
         * @function encode
         * @memberof Game.DealCard
         * @static
         * @param {Game.IDealCard} message DealCard message or plain object to encode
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
            if (message.remainCardsCount != null && message.hasOwnProperty("remainCardsCount"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.remainCardsCount);
            return writer;
        };

        /**
         * Encodes the specified DealCard message, length delimited. Does not implicitly {@link Game.DealCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DealCard
         * @static
         * @param {Game.IDealCard} message DealCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DealCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DealCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DealCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DealCard} DealCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DealCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DealCard();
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
                case 3:
                    message.remainCardsCount = reader.int32();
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
         * @memberof Game.DealCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DealCard} DealCard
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
         * @memberof Game.DealCard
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
            if (message.remainCardsCount != null && message.hasOwnProperty("remainCardsCount"))
                if (!$util.isInteger(message.remainCardsCount))
                    return "remainCardsCount: integer expected";
            return null;
        };

        return DealCard;
    })();

    Game.GrabCard = (function() {

        /**
         * Properties of a GrabCard.
         * @memberof Game
         * @interface IGrabCard
         * @property {number|null} [seatId] GrabCard seatId
         * @property {number|Long|null} [userId] GrabCard userId
         * @property {number|null} [card] GrabCard card
         * @property {string|null} [extendInfo] GrabCard extendInfo
         * @property {number|null} [remainCardNum] GrabCard remainCardNum
         */

        /**
         * Constructs a new GrabCard.
         * @memberof Game
         * @classdesc Represents a GrabCard.
         * @implements IGrabCard
         * @constructor
         * @param {Game.IGrabCard=} [properties] Properties to set
         */
        function GrabCard(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GrabCard seatId.
         * @member {number} seatId
         * @memberof Game.GrabCard
         * @instance
         */
        GrabCard.prototype.seatId = 0;

        /**
         * GrabCard userId.
         * @member {number|Long} userId
         * @memberof Game.GrabCard
         * @instance
         */
        GrabCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GrabCard card.
         * @member {number} card
         * @memberof Game.GrabCard
         * @instance
         */
        GrabCard.prototype.card = 0;

        /**
         * GrabCard extendInfo.
         * @member {string} extendInfo
         * @memberof Game.GrabCard
         * @instance
         */
        GrabCard.prototype.extendInfo = "";

        /**
         * GrabCard remainCardNum.
         * @member {number} remainCardNum
         * @memberof Game.GrabCard
         * @instance
         */
        GrabCard.prototype.remainCardNum = 0;

        /**
         * Creates a new GrabCard instance using the specified properties.
         * @function create
         * @memberof Game.GrabCard
         * @static
         * @param {Game.IGrabCard=} [properties] Properties to set
         * @returns {Game.GrabCard} GrabCard instance
         */
        GrabCard.create = function create(properties) {
            return new GrabCard(properties);
        };

        /**
         * Encodes the specified GrabCard message. Does not implicitly {@link Game.GrabCard.verify|verify} messages.
         * @function encode
         * @memberof Game.GrabCard
         * @static
         * @param {Game.IGrabCard} message GrabCard message or plain object to encode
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
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.extendInfo);
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.remainCardNum);
            return writer;
        };

        /**
         * Encodes the specified GrabCard message, length delimited. Does not implicitly {@link Game.GrabCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.GrabCard
         * @static
         * @param {Game.IGrabCard} message GrabCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GrabCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GrabCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.GrabCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.GrabCard} GrabCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GrabCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.GrabCard();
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
                    message.extendInfo = reader.string();
                    break;
                case 5:
                    message.remainCardNum = reader.int32();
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
         * @memberof Game.GrabCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.GrabCard} GrabCard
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
         * @memberof Game.GrabCard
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
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                if (!$util.isInteger(message.remainCardNum))
                    return "remainCardNum: integer expected";
            return null;
        };

        return GrabCard;
    })();

    Game.HandCard = (function() {

        /**
         * Properties of a HandCard.
         * @memberof Game
         * @interface IHandCard
         * @property {Array.<number>|null} [handCards] HandCard handCards
         * @property {Array.<Common.IHandOpGroup>|null} [opGroups] HandCard opGroups
         * @property {number|null} [huCard] HandCard huCard
         * @property {number|null} [tingCard] HandCard tingCard
         * @property {number|null} [isUnTing] HandCard isUnTing
         * @property {string|null} [customData] HandCard customData
         */

        /**
         * Constructs a new HandCard.
         * @memberof Game
         * @classdesc Represents a HandCard.
         * @implements IHandCard
         * @constructor
         * @param {Game.IHandCard=} [properties] Properties to set
         */
        function HandCard(properties) {
            this.handCards = [];
            this.opGroups = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HandCard handCards.
         * @member {Array.<number>} handCards
         * @memberof Game.HandCard
         * @instance
         */
        HandCard.prototype.handCards = $util.emptyArray;

        /**
         * HandCard opGroups.
         * @member {Array.<Common.IHandOpGroup>} opGroups
         * @memberof Game.HandCard
         * @instance
         */
        HandCard.prototype.opGroups = $util.emptyArray;

        /**
         * HandCard huCard.
         * @member {number} huCard
         * @memberof Game.HandCard
         * @instance
         */
        HandCard.prototype.huCard = 0;

        /**
         * HandCard tingCard.
         * @member {number} tingCard
         * @memberof Game.HandCard
         * @instance
         */
        HandCard.prototype.tingCard = 0;

        /**
         * HandCard isUnTing.
         * @member {number} isUnTing
         * @memberof Game.HandCard
         * @instance
         */
        HandCard.prototype.isUnTing = 0;

        /**
         * HandCard customData.
         * @member {string} customData
         * @memberof Game.HandCard
         * @instance
         */
        HandCard.prototype.customData = "";

        /**
         * Creates a new HandCard instance using the specified properties.
         * @function create
         * @memberof Game.HandCard
         * @static
         * @param {Game.IHandCard=} [properties] Properties to set
         * @returns {Game.HandCard} HandCard instance
         */
        HandCard.create = function create(properties) {
            return new HandCard(properties);
        };

        /**
         * Encodes the specified HandCard message. Does not implicitly {@link Game.HandCard.verify|verify} messages.
         * @function encode
         * @memberof Game.HandCard
         * @static
         * @param {Game.IHandCard} message HandCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.handCards != null && message.handCards.length)
                for (var i = 0; i < message.handCards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.handCards[i]);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.Common.HandOpGroup.encode(message.opGroups[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.huCard);
            if (message.tingCard != null && message.hasOwnProperty("tingCard"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.tingCard);
            if (message.isUnTing != null && message.hasOwnProperty("isUnTing"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.isUnTing);
            if (message.customData != null && message.hasOwnProperty("customData"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.customData);
            return writer;
        };

        /**
         * Encodes the specified HandCard message, length delimited. Does not implicitly {@link Game.HandCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.HandCard
         * @static
         * @param {Game.IHandCard} message HandCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HandCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.HandCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.HandCard} HandCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.HandCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.handCards && message.handCards.length))
                        message.handCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.handCards.push(reader.int32());
                    } else
                        message.handCards.push(reader.int32());
                    break;
                case 2:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.Common.HandOpGroup.decode(reader, reader.uint32()));
                    break;
                case 3:
                    message.huCard = reader.int32();
                    break;
                case 4:
                    message.tingCard = reader.int32();
                    break;
                case 5:
                    message.isUnTing = reader.int32();
                    break;
                case 6:
                    message.customData = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HandCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.HandCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.HandCard} HandCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HandCard message.
         * @function verify
         * @memberof Game.HandCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HandCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.handCards != null && message.hasOwnProperty("handCards")) {
                if (!Array.isArray(message.handCards))
                    return "handCards: array expected";
                for (var i = 0; i < message.handCards.length; ++i)
                    if (!$util.isInteger(message.handCards[i]))
                        return "handCards: integer[] expected";
            }
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.Common.HandOpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                if (!$util.isInteger(message.huCard))
                    return "huCard: integer expected";
            if (message.tingCard != null && message.hasOwnProperty("tingCard"))
                if (!$util.isInteger(message.tingCard))
                    return "tingCard: integer expected";
            if (message.isUnTing != null && message.hasOwnProperty("isUnTing"))
                if (!$util.isInteger(message.isUnTing))
                    return "isUnTing: integer expected";
            if (message.customData != null && message.hasOwnProperty("customData"))
                if (!$util.isString(message.customData))
                    return "customData: string expected";
            return null;
        };

        return HandCard;
    })();

    Game.OperationResult = (function() {

        /**
         * Properties of an OperationResult.
         * @memberof Game
         * @interface IOperationResult
         * @property {number|null} [seatId] OperationResult seatId
         * @property {number|Long|null} [userId] OperationResult userId
         * @property {number|Long|null} [opCode] OperationResult opCode
         * @property {number|null} [opCard] OperationResult opCard
         * @property {Array.<number>|null} [opCards] OperationResult opCards
         * @property {number|null} [cardSeatId] OperationResult cardSeatId
         * @property {number|Long|null} [cardUserId] OperationResult cardUserId
         * @property {Game.IHandCard|null} [handCard] OperationResult handCard
         * @property {number|null} [huNum] OperationResult huNum
         * @property {Common.IHuSeatInfo|null} [huInfo] OperationResult huInfo
         * @property {Array.<Common.IHuInfo>|null} [tingInfos] OperationResult tingInfos
         * @property {string|null} [CustomData] OperationResult CustomData
         * @property {string|null} [extendInfo] OperationResult extendInfo
         */

        /**
         * Constructs a new OperationResult.
         * @memberof Game
         * @classdesc Represents an OperationResult.
         * @implements IOperationResult
         * @constructor
         * @param {Game.IOperationResult=} [properties] Properties to set
         */
        function OperationResult(properties) {
            this.opCards = [];
            this.tingInfos = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OperationResult seatId.
         * @member {number} seatId
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.seatId = 0;

        /**
         * OperationResult userId.
         * @member {number|Long} userId
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OperationResult opCode.
         * @member {number|Long} opCode
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OperationResult opCard.
         * @member {number} opCard
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.opCard = 0;

        /**
         * OperationResult opCards.
         * @member {Array.<number>} opCards
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.opCards = $util.emptyArray;

        /**
         * OperationResult cardSeatId.
         * @member {number} cardSeatId
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.cardSeatId = 0;

        /**
         * OperationResult cardUserId.
         * @member {number|Long} cardUserId
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.cardUserId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * OperationResult handCard.
         * @member {Game.IHandCard|null|undefined} handCard
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.handCard = null;

        /**
         * OperationResult huNum.
         * @member {number} huNum
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.huNum = 0;

        /**
         * OperationResult huInfo.
         * @member {Common.IHuSeatInfo|null|undefined} huInfo
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.huInfo = null;

        /**
         * OperationResult tingInfos.
         * @member {Array.<Common.IHuInfo>} tingInfos
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.tingInfos = $util.emptyArray;

        /**
         * OperationResult CustomData.
         * @member {string} CustomData
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.CustomData = "";

        /**
         * OperationResult extendInfo.
         * @member {string} extendInfo
         * @memberof Game.OperationResult
         * @instance
         */
        OperationResult.prototype.extendInfo = "";

        /**
         * Creates a new OperationResult instance using the specified properties.
         * @function create
         * @memberof Game.OperationResult
         * @static
         * @param {Game.IOperationResult=} [properties] Properties to set
         * @returns {Game.OperationResult} OperationResult instance
         */
        OperationResult.create = function create(properties) {
            return new OperationResult(properties);
        };

        /**
         * Encodes the specified OperationResult message. Does not implicitly {@link Game.OperationResult.verify|verify} messages.
         * @function encode
         * @memberof Game.OperationResult
         * @static
         * @param {Game.IOperationResult} message OperationResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OperationResult.encode = function encode(message, writer) {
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
            if (message.handCard != null && message.hasOwnProperty("handCard"))
                $root.Game.HandCard.encode(message.handCard, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.huNum != null && message.hasOwnProperty("huNum"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.huNum);
            if (message.huInfo != null && message.hasOwnProperty("huInfo"))
                $root.Common.HuSeatInfo.encode(message.huInfo, writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
            if (message.tingInfos != null && message.tingInfos.length)
                for (var i = 0; i < message.tingInfos.length; ++i)
                    $root.Common.HuInfo.encode(message.tingInfos[i], writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.CustomData != null && message.hasOwnProperty("CustomData"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.CustomData);
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.extendInfo);
            return writer;
        };

        /**
         * Encodes the specified OperationResult message, length delimited. Does not implicitly {@link Game.OperationResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.OperationResult
         * @static
         * @param {Game.IOperationResult} message OperationResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OperationResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OperationResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.OperationResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.OperationResult} OperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OperationResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.OperationResult();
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
                    message.handCard = $root.Game.HandCard.decode(reader, reader.uint32());
                    break;
                case 9:
                    message.huNum = reader.int32();
                    break;
                case 10:
                    message.huInfo = $root.Common.HuSeatInfo.decode(reader, reader.uint32());
                    break;
                case 11:
                    if (!(message.tingInfos && message.tingInfos.length))
                        message.tingInfos = [];
                    message.tingInfos.push($root.Common.HuInfo.decode(reader, reader.uint32()));
                    break;
                case 12:
                    message.CustomData = reader.string();
                    break;
                case 13:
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
         * Decodes an OperationResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.OperationResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.OperationResult} OperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OperationResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OperationResult message.
         * @function verify
         * @memberof Game.OperationResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OperationResult.verify = function verify(message) {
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
            if (message.handCard != null && message.hasOwnProperty("handCard")) {
                var error = $root.Game.HandCard.verify(message.handCard);
                if (error)
                    return "handCard." + error;
            }
            if (message.huNum != null && message.hasOwnProperty("huNum"))
                if (!$util.isInteger(message.huNum))
                    return "huNum: integer expected";
            if (message.huInfo != null && message.hasOwnProperty("huInfo")) {
                var error = $root.Common.HuSeatInfo.verify(message.huInfo);
                if (error)
                    return "huInfo." + error;
            }
            if (message.tingInfos != null && message.hasOwnProperty("tingInfos")) {
                if (!Array.isArray(message.tingInfos))
                    return "tingInfos: array expected";
                for (var i = 0; i < message.tingInfos.length; ++i) {
                    var error = $root.Common.HuInfo.verify(message.tingInfos[i]);
                    if (error)
                        return "tingInfos." + error;
                }
            }
            if (message.CustomData != null && message.hasOwnProperty("CustomData"))
                if (!$util.isString(message.CustomData))
                    return "CustomData: string expected";
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            return null;
        };

        return OperationResult;
    })();

    Game.gangOperationResult = (function() {

        /**
         * Properties of a gangOperationResult.
         * @memberof Game
         * @interface IgangOperationResult
         * @property {number|null} [seatId] gangOperationResult seatId
         * @property {number|Long|null} [userId] gangOperationResult userId
         * @property {number|null} [gangNum] gangOperationResult gangNum
         * @property {string|null} [gangType] gangOperationResult gangType
         */

        /**
         * Constructs a new gangOperationResult.
         * @memberof Game
         * @classdesc Represents a gangOperationResult.
         * @implements IgangOperationResult
         * @constructor
         * @param {Game.IgangOperationResult=} [properties] Properties to set
         */
        function gangOperationResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * gangOperationResult seatId.
         * @member {number} seatId
         * @memberof Game.gangOperationResult
         * @instance
         */
        gangOperationResult.prototype.seatId = 0;

        /**
         * gangOperationResult userId.
         * @member {number|Long} userId
         * @memberof Game.gangOperationResult
         * @instance
         */
        gangOperationResult.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * gangOperationResult gangNum.
         * @member {number} gangNum
         * @memberof Game.gangOperationResult
         * @instance
         */
        gangOperationResult.prototype.gangNum = 0;

        /**
         * gangOperationResult gangType.
         * @member {string} gangType
         * @memberof Game.gangOperationResult
         * @instance
         */
        gangOperationResult.prototype.gangType = "";

        /**
         * Creates a new gangOperationResult instance using the specified properties.
         * @function create
         * @memberof Game.gangOperationResult
         * @static
         * @param {Game.IgangOperationResult=} [properties] Properties to set
         * @returns {Game.gangOperationResult} gangOperationResult instance
         */
        gangOperationResult.create = function create(properties) {
            return new gangOperationResult(properties);
        };

        /**
         * Encodes the specified gangOperationResult message. Does not implicitly {@link Game.gangOperationResult.verify|verify} messages.
         * @function encode
         * @memberof Game.gangOperationResult
         * @static
         * @param {Game.IgangOperationResult} message gangOperationResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        gangOperationResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.gangNum != null && message.hasOwnProperty("gangNum"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.gangNum);
            if (message.gangType != null && message.hasOwnProperty("gangType"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.gangType);
            return writer;
        };

        /**
         * Encodes the specified gangOperationResult message, length delimited. Does not implicitly {@link Game.gangOperationResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.gangOperationResult
         * @static
         * @param {Game.IgangOperationResult} message gangOperationResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        gangOperationResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a gangOperationResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.gangOperationResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.gangOperationResult} gangOperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        gangOperationResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.gangOperationResult();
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
                    message.gangNum = reader.int32();
                    break;
                case 4:
                    message.gangType = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a gangOperationResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.gangOperationResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.gangOperationResult} gangOperationResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        gangOperationResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a gangOperationResult message.
         * @function verify
         * @memberof Game.gangOperationResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        gangOperationResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.gangNum != null && message.hasOwnProperty("gangNum"))
                if (!$util.isInteger(message.gangNum))
                    return "gangNum: integer expected";
            if (message.gangType != null && message.hasOwnProperty("gangType"))
                if (!$util.isString(message.gangType))
                    return "gangType: string expected";
            return null;
        };

        return gangOperationResult;
    })();

    Game.Operation = (function() {

        /**
         * Properties of an Operation.
         * @memberof Game
         * @interface IOperation
         * @property {number|null} [seatId] Operation seatId
         * @property {number|Long|null} [userId] Operation userId
         * @property {number|null} [cardSeatId] Operation cardSeatId
         * @property {number|Long|null} [cardUserId] Operation cardUserId
         * @property {Array.<Common.IOpGroup>|null} [opGroups] Operation opGroups
         * @property {Array.<Common.ITingInfo>|null} [tingInfos] Operation tingInfos
         * @property {string|null} [extendInfo] Operation extendInfo
         */

        /**
         * Constructs a new Operation.
         * @memberof Game
         * @classdesc Represents an Operation.
         * @implements IOperation
         * @constructor
         * @param {Game.IOperation=} [properties] Properties to set
         */
        function Operation(properties) {
            this.opGroups = [];
            this.tingInfos = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Operation seatId.
         * @member {number} seatId
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.seatId = 0;

        /**
         * Operation userId.
         * @member {number|Long} userId
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Operation cardSeatId.
         * @member {number} cardSeatId
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.cardSeatId = 0;

        /**
         * Operation cardUserId.
         * @member {number|Long} cardUserId
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.cardUserId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Operation opGroups.
         * @member {Array.<Common.IOpGroup>} opGroups
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.opGroups = $util.emptyArray;

        /**
         * Operation tingInfos.
         * @member {Array.<Common.ITingInfo>} tingInfos
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.tingInfos = $util.emptyArray;

        /**
         * Operation extendInfo.
         * @member {string} extendInfo
         * @memberof Game.Operation
         * @instance
         */
        Operation.prototype.extendInfo = "";

        /**
         * Creates a new Operation instance using the specified properties.
         * @function create
         * @memberof Game.Operation
         * @static
         * @param {Game.IOperation=} [properties] Properties to set
         * @returns {Game.Operation} Operation instance
         */
        Operation.create = function create(properties) {
            return new Operation(properties);
        };

        /**
         * Encodes the specified Operation message. Does not implicitly {@link Game.Operation.verify|verify} messages.
         * @function encode
         * @memberof Game.Operation
         * @static
         * @param {Game.IOperation} message Operation message or plain object to encode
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
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.cardSeatId);
            if (message.cardUserId != null && message.hasOwnProperty("cardUserId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.cardUserId);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.Common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.tingInfos != null && message.tingInfos.length)
                for (var i = 0; i < message.tingInfos.length; ++i)
                    $root.Common.TingInfo.encode(message.tingInfos[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.extendInfo);
            return writer;
        };

        /**
         * Encodes the specified Operation message, length delimited. Does not implicitly {@link Game.Operation.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.Operation
         * @static
         * @param {Game.IOperation} message Operation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Operation.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an Operation message from the specified reader or buffer.
         * @function decode
         * @memberof Game.Operation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.Operation} Operation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Operation.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.Operation();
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
                    message.cardSeatId = reader.int32();
                    break;
                case 4:
                    message.cardUserId = reader.int64();
                    break;
                case 5:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.Common.OpGroup.decode(reader, reader.uint32()));
                    break;
                case 6:
                    if (!(message.tingInfos && message.tingInfos.length))
                        message.tingInfos = [];
                    message.tingInfos.push($root.Common.TingInfo.decode(reader, reader.uint32()));
                    break;
                case 7:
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
         * Decodes an Operation message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.Operation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.Operation} Operation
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
         * @memberof Game.Operation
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
                    var error = $root.Common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            if (message.tingInfos != null && message.hasOwnProperty("tingInfos")) {
                if (!Array.isArray(message.tingInfos))
                    return "tingInfos: array expected";
                for (var i = 0; i < message.tingInfos.length; ++i) {
                    var error = $root.Common.TingInfo.verify(message.tingInfos[i]);
                    if (error)
                        return "tingInfos." + error;
                }
            }
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            return null;
        };

        return Operation;
    })();

    Game.SettleRecordData = (function() {

        /**
         * Properties of a SettleRecordData.
         * @memberof Game
         * @interface ISettleRecordData
         * @property {number|null} [huType] SettleRecordData huType
         * @property {number|null} [huCard] SettleRecordData huCard
         * @property {Array.<number>|null} [losers] SettleRecordData losers
         * @property {number|null} [paoSeatId] SettleRecordData paoSeatId
         * @property {Array.<number>|null} [winners] SettleRecordData winners
         */

        /**
         * Constructs a new SettleRecordData.
         * @memberof Game
         * @classdesc Represents a SettleRecordData.
         * @implements ISettleRecordData
         * @constructor
         * @param {Game.ISettleRecordData=} [properties] Properties to set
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
         * @memberof Game.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.huType = 0;

        /**
         * SettleRecordData huCard.
         * @member {number} huCard
         * @memberof Game.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.huCard = 0;

        /**
         * SettleRecordData losers.
         * @member {Array.<number>} losers
         * @memberof Game.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.losers = $util.emptyArray;

        /**
         * SettleRecordData paoSeatId.
         * @member {number} paoSeatId
         * @memberof Game.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.paoSeatId = 0;

        /**
         * SettleRecordData winners.
         * @member {Array.<number>} winners
         * @memberof Game.SettleRecordData
         * @instance
         */
        SettleRecordData.prototype.winners = $util.emptyArray;

        /**
         * Creates a new SettleRecordData instance using the specified properties.
         * @function create
         * @memberof Game.SettleRecordData
         * @static
         * @param {Game.ISettleRecordData=} [properties] Properties to set
         * @returns {Game.SettleRecordData} SettleRecordData instance
         */
        SettleRecordData.create = function create(properties) {
            return new SettleRecordData(properties);
        };

        /**
         * Encodes the specified SettleRecordData message. Does not implicitly {@link Game.SettleRecordData.verify|verify} messages.
         * @function encode
         * @memberof Game.SettleRecordData
         * @static
         * @param {Game.ISettleRecordData} message SettleRecordData message or plain object to encode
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
         * Encodes the specified SettleRecordData message, length delimited. Does not implicitly {@link Game.SettleRecordData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SettleRecordData
         * @static
         * @param {Game.ISettleRecordData} message SettleRecordData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleRecordData.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleRecordData message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SettleRecordData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SettleRecordData} SettleRecordData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleRecordData.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SettleRecordData();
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
         * @memberof Game.SettleRecordData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SettleRecordData} SettleRecordData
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
         * @memberof Game.SettleRecordData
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

    Game.Settle = (function() {

        /**
         * Properties of a Settle.
         * @memberof Game
         * @interface ISettle
         * @property {Array.<Common.IOnceSettleMoney>|null} [settleMoney] Settle settleMoney
         * @property {number|null} [opCode] Settle opCode
         */

        /**
         * Constructs a new Settle.
         * @memberof Game
         * @classdesc Represents a Settle.
         * @implements ISettle
         * @constructor
         * @param {Game.ISettle=} [properties] Properties to set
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
         * @member {Array.<Common.IOnceSettleMoney>} settleMoney
         * @memberof Game.Settle
         * @instance
         */
        Settle.prototype.settleMoney = $util.emptyArray;

        /**
         * Settle opCode.
         * @member {number} opCode
         * @memberof Game.Settle
         * @instance
         */
        Settle.prototype.opCode = 0;

        /**
         * Creates a new Settle instance using the specified properties.
         * @function create
         * @memberof Game.Settle
         * @static
         * @param {Game.ISettle=} [properties] Properties to set
         * @returns {Game.Settle} Settle instance
         */
        Settle.create = function create(properties) {
            return new Settle(properties);
        };

        /**
         * Encodes the specified Settle message. Does not implicitly {@link Game.Settle.verify|verify} messages.
         * @function encode
         * @memberof Game.Settle
         * @static
         * @param {Game.ISettle} message Settle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Settle.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.settleMoney != null && message.settleMoney.length)
                for (var i = 0; i < message.settleMoney.length; ++i)
                    $root.Common.OnceSettleMoney.encode(message.settleMoney[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.opCode != null && message.hasOwnProperty("opCode"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.opCode);
            return writer;
        };

        /**
         * Encodes the specified Settle message, length delimited. Does not implicitly {@link Game.Settle.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.Settle
         * @static
         * @param {Game.ISettle} message Settle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Settle.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Settle message from the specified reader or buffer.
         * @function decode
         * @memberof Game.Settle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.Settle} Settle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Settle.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.Settle();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.settleMoney && message.settleMoney.length))
                        message.settleMoney = [];
                    message.settleMoney.push($root.Common.OnceSettleMoney.decode(reader, reader.uint32()));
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
         * @memberof Game.Settle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.Settle} Settle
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
         * @memberof Game.Settle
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
                    var error = $root.Common.OnceSettleMoney.verify(message.settleMoney[i]);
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

    Game.UserCancel = (function() {

        /**
         * Properties of a UserCancel.
         * @memberof Game
         * @interface IUserCancel
         * @property {number|Long|null} [code] UserCancel code
         */

        /**
         * Constructs a new UserCancel.
         * @memberof Game
         * @classdesc Represents a UserCancel.
         * @implements IUserCancel
         * @constructor
         * @param {Game.IUserCancel=} [properties] Properties to set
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
         * @memberof Game.UserCancel
         * @instance
         */
        UserCancel.prototype.code = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new UserCancel instance using the specified properties.
         * @function create
         * @memberof Game.UserCancel
         * @static
         * @param {Game.IUserCancel=} [properties] Properties to set
         * @returns {Game.UserCancel} UserCancel instance
         */
        UserCancel.create = function create(properties) {
            return new UserCancel(properties);
        };

        /**
         * Encodes the specified UserCancel message. Does not implicitly {@link Game.UserCancel.verify|verify} messages.
         * @function encode
         * @memberof Game.UserCancel
         * @static
         * @param {Game.IUserCancel} message UserCancel message or plain object to encode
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
         * Encodes the specified UserCancel message, length delimited. Does not implicitly {@link Game.UserCancel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserCancel
         * @static
         * @param {Game.IUserCancel} message UserCancel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserCancel.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserCancel message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserCancel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserCancel} UserCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserCancel.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserCancel();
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
         * @memberof Game.UserCancel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserCancel} UserCancel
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
         * @memberof Game.UserCancel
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

    Game.PackageAck = (function() {

        /**
         * Properties of a PackageAck.
         * @memberof Game
         * @interface IPackageAck
         * @property {number|Long|null} [cmd] PackageAck cmd
         * @property {number|null} [result] PackageAck result
         * @property {string|null} [msg] PackageAck msg
         */

        /**
         * Constructs a new PackageAck.
         * @memberof Game
         * @classdesc Represents a PackageAck.
         * @implements IPackageAck
         * @constructor
         * @param {Game.IPackageAck=} [properties] Properties to set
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
         * @memberof Game.PackageAck
         * @instance
         */
        PackageAck.prototype.cmd = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PackageAck result.
         * @member {number} result
         * @memberof Game.PackageAck
         * @instance
         */
        PackageAck.prototype.result = 0;

        /**
         * PackageAck msg.
         * @member {string} msg
         * @memberof Game.PackageAck
         * @instance
         */
        PackageAck.prototype.msg = "";

        /**
         * Creates a new PackageAck instance using the specified properties.
         * @function create
         * @memberof Game.PackageAck
         * @static
         * @param {Game.IPackageAck=} [properties] Properties to set
         * @returns {Game.PackageAck} PackageAck instance
         */
        PackageAck.create = function create(properties) {
            return new PackageAck(properties);
        };

        /**
         * Encodes the specified PackageAck message. Does not implicitly {@link Game.PackageAck.verify|verify} messages.
         * @function encode
         * @memberof Game.PackageAck
         * @static
         * @param {Game.IPackageAck} message PackageAck message or plain object to encode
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
         * Encodes the specified PackageAck message, length delimited. Does not implicitly {@link Game.PackageAck.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PackageAck
         * @static
         * @param {Game.IPackageAck} message PackageAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageAck.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PackageAck message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PackageAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PackageAck} PackageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageAck.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PackageAck();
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
         * @memberof Game.PackageAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PackageAck} PackageAck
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
         * @memberof Game.PackageAck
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

    Game.UserWaitOperate = (function() {

        /**
         * Properties of a UserWaitOperate.
         * @memberof Game
         * @interface IUserWaitOperate
         * @property {number|null} [opCard] UserWaitOperate opCard
         */

        /**
         * Constructs a new UserWaitOperate.
         * @memberof Game
         * @classdesc Represents a UserWaitOperate.
         * @implements IUserWaitOperate
         * @constructor
         * @param {Game.IUserWaitOperate=} [properties] Properties to set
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
         * @memberof Game.UserWaitOperate
         * @instance
         */
        UserWaitOperate.prototype.opCard = 0;

        /**
         * Creates a new UserWaitOperate instance using the specified properties.
         * @function create
         * @memberof Game.UserWaitOperate
         * @static
         * @param {Game.IUserWaitOperate=} [properties] Properties to set
         * @returns {Game.UserWaitOperate} UserWaitOperate instance
         */
        UserWaitOperate.create = function create(properties) {
            return new UserWaitOperate(properties);
        };

        /**
         * Encodes the specified UserWaitOperate message. Does not implicitly {@link Game.UserWaitOperate.verify|verify} messages.
         * @function encode
         * @memberof Game.UserWaitOperate
         * @static
         * @param {Game.IUserWaitOperate} message UserWaitOperate message or plain object to encode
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
         * Encodes the specified UserWaitOperate message, length delimited. Does not implicitly {@link Game.UserWaitOperate.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserWaitOperate
         * @static
         * @param {Game.IUserWaitOperate} message UserWaitOperate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserWaitOperate.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserWaitOperate message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserWaitOperate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserWaitOperate} UserWaitOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserWaitOperate.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserWaitOperate();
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
         * @memberof Game.UserWaitOperate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserWaitOperate} UserWaitOperate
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
         * @memberof Game.UserWaitOperate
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

    Game.SelectGangCard = (function() {

        /**
         * Properties of a SelectGangCard.
         * @memberof Game
         * @interface ISelectGangCard
         * @property {number|null} [seatId] SelectGangCard seatId
         * @property {number|Long|null} [userId] SelectGangCard userId
         * @property {number|null} [card] SelectGangCard card
         * @property {Array.<number>|null} [cards] SelectGangCard cards
         */

        /**
         * Constructs a new SelectGangCard.
         * @memberof Game
         * @classdesc Represents a SelectGangCard.
         * @implements ISelectGangCard
         * @constructor
         * @param {Game.ISelectGangCard=} [properties] Properties to set
         */
        function SelectGangCard(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SelectGangCard seatId.
         * @member {number} seatId
         * @memberof Game.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.seatId = 0;

        /**
         * SelectGangCard userId.
         * @member {number|Long} userId
         * @memberof Game.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SelectGangCard card.
         * @member {number} card
         * @memberof Game.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.card = 0;

        /**
         * SelectGangCard cards.
         * @member {Array.<number>} cards
         * @memberof Game.SelectGangCard
         * @instance
         */
        SelectGangCard.prototype.cards = $util.emptyArray;

        /**
         * Creates a new SelectGangCard instance using the specified properties.
         * @function create
         * @memberof Game.SelectGangCard
         * @static
         * @param {Game.ISelectGangCard=} [properties] Properties to set
         * @returns {Game.SelectGangCard} SelectGangCard instance
         */
        SelectGangCard.create = function create(properties) {
            return new SelectGangCard(properties);
        };

        /**
         * Encodes the specified SelectGangCard message. Does not implicitly {@link Game.SelectGangCard.verify|verify} messages.
         * @function encode
         * @memberof Game.SelectGangCard
         * @static
         * @param {Game.ISelectGangCard} message SelectGangCard message or plain object to encode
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
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified SelectGangCard message, length delimited. Does not implicitly {@link Game.SelectGangCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SelectGangCard
         * @static
         * @param {Game.ISelectGangCard} message SelectGangCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SelectGangCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SelectGangCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SelectGangCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SelectGangCard} SelectGangCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SelectGangCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SelectGangCard();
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
         * Decodes a SelectGangCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SelectGangCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SelectGangCard} SelectGangCard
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
         * @memberof Game.SelectGangCard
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
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            return null;
        };

        return SelectGangCard;
    })();

    Game.GangCards = (function() {

        /**
         * Properties of a GangCards.
         * @memberof Game
         * @interface IGangCards
         * @property {Array.<number>|null} [cards] GangCards cards
         */

        /**
         * Constructs a new GangCards.
         * @memberof Game
         * @classdesc Represents a GangCards.
         * @implements IGangCards
         * @constructor
         * @param {Game.IGangCards=} [properties] Properties to set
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
         * @memberof Game.GangCards
         * @instance
         */
        GangCards.prototype.cards = $util.emptyArray;

        /**
         * Creates a new GangCards instance using the specified properties.
         * @function create
         * @memberof Game.GangCards
         * @static
         * @param {Game.IGangCards=} [properties] Properties to set
         * @returns {Game.GangCards} GangCards instance
         */
        GangCards.create = function create(properties) {
            return new GangCards(properties);
        };

        /**
         * Encodes the specified GangCards message. Does not implicitly {@link Game.GangCards.verify|verify} messages.
         * @function encode
         * @memberof Game.GangCards
         * @static
         * @param {Game.IGangCards} message GangCards message or plain object to encode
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
         * Encodes the specified GangCards message, length delimited. Does not implicitly {@link Game.GangCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.GangCards
         * @static
         * @param {Game.IGangCards} message GangCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GangCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GangCards message from the specified reader or buffer.
         * @function decode
         * @memberof Game.GangCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.GangCards} GangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GangCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.GangCards();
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
         * @memberof Game.GangCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.GangCards} GangCards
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
         * @memberof Game.GangCards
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

    Game.Gang = (function() {

        /**
         * Properties of a Gang.
         * @memberof Game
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
         * @memberof Game
         * @classdesc Represents a Gang.
         * @implements IGang
         * @constructor
         * @param {Game.IGang=} [properties] Properties to set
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
         * @memberof Game.Gang
         * @instance
         */
        Gang.prototype.seatId = 0;

        /**
         * Gang userId.
         * @member {number|Long} userId
         * @memberof Game.Gang
         * @instance
         */
        Gang.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Gang opCode.
         * @member {number|Long} opCode
         * @memberof Game.Gang
         * @instance
         */
        Gang.prototype.opCode = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Gang cardSeatId.
         * @member {number} cardSeatId
         * @memberof Game.Gang
         * @instance
         */
        Gang.prototype.cardSeatId = 0;

        /**
         * Gang cardUserId.
         * @member {number|Long} cardUserId
         * @memberof Game.Gang
         * @instance
         */
        Gang.prototype.cardUserId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Gang gangMoney.
         * @member {Array.<number|Long>} gangMoney
         * @memberof Game.Gang
         * @instance
         */
        Gang.prototype.gangMoney = $util.emptyArray;

        /**
         * Creates a new Gang instance using the specified properties.
         * @function create
         * @memberof Game.Gang
         * @static
         * @param {Game.IGang=} [properties] Properties to set
         * @returns {Game.Gang} Gang instance
         */
        Gang.create = function create(properties) {
            return new Gang(properties);
        };

        /**
         * Encodes the specified Gang message. Does not implicitly {@link Game.Gang.verify|verify} messages.
         * @function encode
         * @memberof Game.Gang
         * @static
         * @param {Game.IGang} message Gang message or plain object to encode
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
         * Encodes the specified Gang message, length delimited. Does not implicitly {@link Game.Gang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.Gang
         * @static
         * @param {Game.IGang} message Gang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Gang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Gang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.Gang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.Gang} Gang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Gang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.Gang();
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
         * @memberof Game.Gang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.Gang} Gang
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
         * @memberof Game.Gang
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

    Game.FenZhang = (function() {

        /**
         * Properties of a FenZhang.
         * @memberof Game
         * @interface IFenZhang
         * @property {number|null} [seatId] FenZhang seatId
         * @property {number|Long|null} [userId] FenZhang userId
         * @property {Array.<number>|null} [cards] FenZhang cards
         * @property {Array.<Common.IOpGroup>|null} [opGroups] FenZhang opGroups
         */

        /**
         * Constructs a new FenZhang.
         * @memberof Game
         * @classdesc Represents a FenZhang.
         * @implements IFenZhang
         * @constructor
         * @param {Game.IFenZhang=} [properties] Properties to set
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
         * @memberof Game.FenZhang
         * @instance
         */
        FenZhang.prototype.seatId = 0;

        /**
         * FenZhang userId.
         * @member {number|Long} userId
         * @memberof Game.FenZhang
         * @instance
         */
        FenZhang.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FenZhang cards.
         * @member {Array.<number>} cards
         * @memberof Game.FenZhang
         * @instance
         */
        FenZhang.prototype.cards = $util.emptyArray;

        /**
         * FenZhang opGroups.
         * @member {Array.<Common.IOpGroup>} opGroups
         * @memberof Game.FenZhang
         * @instance
         */
        FenZhang.prototype.opGroups = $util.emptyArray;

        /**
         * Creates a new FenZhang instance using the specified properties.
         * @function create
         * @memberof Game.FenZhang
         * @static
         * @param {Game.IFenZhang=} [properties] Properties to set
         * @returns {Game.FenZhang} FenZhang instance
         */
        FenZhang.create = function create(properties) {
            return new FenZhang(properties);
        };

        /**
         * Encodes the specified FenZhang message. Does not implicitly {@link Game.FenZhang.verify|verify} messages.
         * @function encode
         * @memberof Game.FenZhang
         * @static
         * @param {Game.IFenZhang} message FenZhang message or plain object to encode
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
                    $root.Common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FenZhang message, length delimited. Does not implicitly {@link Game.FenZhang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FenZhang
         * @static
         * @param {Game.IFenZhang} message FenZhang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FenZhang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FenZhang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FenZhang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FenZhang} FenZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FenZhang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FenZhang();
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
                    message.opGroups.push($root.Common.OpGroup.decode(reader, reader.uint32()));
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
         * @memberof Game.FenZhang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FenZhang} FenZhang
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
         * @memberof Game.FenZhang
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
                    var error = $root.Common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            return null;
        };

        return FenZhang;
    })();

    Game.UserPaoQian = (function() {

        /**
         * Properties of a UserPaoQian.
         * @memberof Game
         * @interface IUserPaoQian
         * @property {number|null} [seatId] UserPaoQian seatId
         * @property {number|Long|null} [userId] UserPaoQian userId
         * @property {number|null} [option] UserPaoQian option
         */

        /**
         * Constructs a new UserPaoQian.
         * @memberof Game
         * @classdesc Represents a UserPaoQian.
         * @implements IUserPaoQian
         * @constructor
         * @param {Game.IUserPaoQian=} [properties] Properties to set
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
         * @memberof Game.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.seatId = 0;

        /**
         * UserPaoQian userId.
         * @member {number|Long} userId
         * @memberof Game.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserPaoQian option.
         * @member {number} option
         * @memberof Game.UserPaoQian
         * @instance
         */
        UserPaoQian.prototype.option = 0;

        /**
         * Creates a new UserPaoQian instance using the specified properties.
         * @function create
         * @memberof Game.UserPaoQian
         * @static
         * @param {Game.IUserPaoQian=} [properties] Properties to set
         * @returns {Game.UserPaoQian} UserPaoQian instance
         */
        UserPaoQian.create = function create(properties) {
            return new UserPaoQian(properties);
        };

        /**
         * Encodes the specified UserPaoQian message. Does not implicitly {@link Game.UserPaoQian.verify|verify} messages.
         * @function encode
         * @memberof Game.UserPaoQian
         * @static
         * @param {Game.IUserPaoQian} message UserPaoQian message or plain object to encode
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
         * Encodes the specified UserPaoQian message, length delimited. Does not implicitly {@link Game.UserPaoQian.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserPaoQian
         * @static
         * @param {Game.IUserPaoQian} message UserPaoQian message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserPaoQian.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserPaoQian message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserPaoQian
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserPaoQian} UserPaoQian
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserPaoQian.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserPaoQian();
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
         * @memberof Game.UserPaoQian
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserPaoQian} UserPaoQian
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
         * @memberof Game.UserPaoQian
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

    Game.PaoQianOption = (function() {

        /**
         * Properties of a PaoQianOption.
         * @memberof Game
         * @interface IPaoQianOption
         * @property {Array.<number>|null} [options] PaoQianOption options
         * @property {Array.<number>|null} [limit] PaoQianOption limit
         */

        /**
         * Constructs a new PaoQianOption.
         * @memberof Game
         * @classdesc Represents a PaoQianOption.
         * @implements IPaoQianOption
         * @constructor
         * @param {Game.IPaoQianOption=} [properties] Properties to set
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
         * @memberof Game.PaoQianOption
         * @instance
         */
        PaoQianOption.prototype.options = $util.emptyArray;

        /**
         * PaoQianOption limit.
         * @member {Array.<number>} limit
         * @memberof Game.PaoQianOption
         * @instance
         */
        PaoQianOption.prototype.limit = $util.emptyArray;

        /**
         * Creates a new PaoQianOption instance using the specified properties.
         * @function create
         * @memberof Game.PaoQianOption
         * @static
         * @param {Game.IPaoQianOption=} [properties] Properties to set
         * @returns {Game.PaoQianOption} PaoQianOption instance
         */
        PaoQianOption.create = function create(properties) {
            return new PaoQianOption(properties);
        };

        /**
         * Encodes the specified PaoQianOption message. Does not implicitly {@link Game.PaoQianOption.verify|verify} messages.
         * @function encode
         * @memberof Game.PaoQianOption
         * @static
         * @param {Game.IPaoQianOption} message PaoQianOption message or plain object to encode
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
         * Encodes the specified PaoQianOption message, length delimited. Does not implicitly {@link Game.PaoQianOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PaoQianOption
         * @static
         * @param {Game.IPaoQianOption} message PaoQianOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaoQianOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PaoQianOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PaoQianOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PaoQianOption} PaoQianOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaoQianOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PaoQianOption();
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
         * @memberof Game.PaoQianOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PaoQianOption} PaoQianOption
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
         * @memberof Game.PaoQianOption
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

    Game.UserDingQue = (function() {

        /**
         * Properties of a UserDingQue.
         * @memberof Game
         * @interface IUserDingQue
         * @property {number|null} [seatId] UserDingQue seatId
         * @property {number|Long|null} [userId] UserDingQue userId
         * @property {number|null} [option] UserDingQue option
         * @property {number|null} [selectFeiQue] UserDingQue selectFeiQue
         */

        /**
         * Constructs a new UserDingQue.
         * @memberof Game
         * @classdesc Represents a UserDingQue.
         * @implements IUserDingQue
         * @constructor
         * @param {Game.IUserDingQue=} [properties] Properties to set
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
         * @memberof Game.UserDingQue
         * @instance
         */
        UserDingQue.prototype.seatId = 0;

        /**
         * UserDingQue userId.
         * @member {number|Long} userId
         * @memberof Game.UserDingQue
         * @instance
         */
        UserDingQue.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserDingQue option.
         * @member {number} option
         * @memberof Game.UserDingQue
         * @instance
         */
        UserDingQue.prototype.option = 0;

        /**
         * UserDingQue selectFeiQue.
         * @member {number} selectFeiQue
         * @memberof Game.UserDingQue
         * @instance
         */
        UserDingQue.prototype.selectFeiQue = 0;

        /**
         * Creates a new UserDingQue instance using the specified properties.
         * @function create
         * @memberof Game.UserDingQue
         * @static
         * @param {Game.IUserDingQue=} [properties] Properties to set
         * @returns {Game.UserDingQue} UserDingQue instance
         */
        UserDingQue.create = function create(properties) {
            return new UserDingQue(properties);
        };

        /**
         * Encodes the specified UserDingQue message. Does not implicitly {@link Game.UserDingQue.verify|verify} messages.
         * @function encode
         * @memberof Game.UserDingQue
         * @static
         * @param {Game.IUserDingQue} message UserDingQue message or plain object to encode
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
            if (message.selectFeiQue != null && message.hasOwnProperty("selectFeiQue"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.selectFeiQue);
            return writer;
        };

        /**
         * Encodes the specified UserDingQue message, length delimited. Does not implicitly {@link Game.UserDingQue.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserDingQue
         * @static
         * @param {Game.IUserDingQue} message UserDingQue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDingQue.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserDingQue message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserDingQue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserDingQue} UserDingQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserDingQue.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserDingQue();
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
                case 4:
                    message.selectFeiQue = reader.int32();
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
         * @memberof Game.UserDingQue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserDingQue} UserDingQue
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
         * @memberof Game.UserDingQue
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
            if (message.selectFeiQue != null && message.hasOwnProperty("selectFeiQue"))
                if (!$util.isInteger(message.selectFeiQue))
                    return "selectFeiQue: integer expected";
            return null;
        };

        return UserDingQue;
    })();

    Game.DingQueResult = (function() {

        /**
         * Properties of a DingQueResult.
         * @memberof Game
         * @interface IDingQueResult
         * @property {Array.<Game.IUserDingQue>|null} [queData] DingQueResult queData
         */

        /**
         * Constructs a new DingQueResult.
         * @memberof Game
         * @classdesc Represents a DingQueResult.
         * @implements IDingQueResult
         * @constructor
         * @param {Game.IDingQueResult=} [properties] Properties to set
         */
        function DingQueResult(properties) {
            this.queData = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DingQueResult queData.
         * @member {Array.<Game.IUserDingQue>} queData
         * @memberof Game.DingQueResult
         * @instance
         */
        DingQueResult.prototype.queData = $util.emptyArray;

        /**
         * Creates a new DingQueResult instance using the specified properties.
         * @function create
         * @memberof Game.DingQueResult
         * @static
         * @param {Game.IDingQueResult=} [properties] Properties to set
         * @returns {Game.DingQueResult} DingQueResult instance
         */
        DingQueResult.create = function create(properties) {
            return new DingQueResult(properties);
        };

        /**
         * Encodes the specified DingQueResult message. Does not implicitly {@link Game.DingQueResult.verify|verify} messages.
         * @function encode
         * @memberof Game.DingQueResult
         * @static
         * @param {Game.IDingQueResult} message DingQueResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingQueResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.queData != null && message.queData.length)
                for (var i = 0; i < message.queData.length; ++i)
                    $root.Game.UserDingQue.encode(message.queData[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DingQueResult message, length delimited. Does not implicitly {@link Game.DingQueResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DingQueResult
         * @static
         * @param {Game.IDingQueResult} message DingQueResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingQueResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DingQueResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DingQueResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DingQueResult} DingQueResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingQueResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DingQueResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.queData && message.queData.length))
                        message.queData = [];
                    message.queData.push($root.Game.UserDingQue.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DingQueResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.DingQueResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DingQueResult} DingQueResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingQueResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DingQueResult message.
         * @function verify
         * @memberof Game.DingQueResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DingQueResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.queData != null && message.hasOwnProperty("queData")) {
                if (!Array.isArray(message.queData))
                    return "queData: array expected";
                for (var i = 0; i < message.queData.length; ++i) {
                    var error = $root.Game.UserDingQue.verify(message.queData[i]);
                    if (error)
                        return "queData." + error;
                }
            }
            return null;
        };

        return DingQueResult;
    })();

    Game.DingQueOption = (function() {

        /**
         * Properties of a DingQueOption.
         * @memberof Game
         * @interface IDingQueOption
         * @property {Array.<number>|null} [options] DingQueOption options
         * @property {Array.<number>|null} [suggestion] DingQueOption suggestion
         */

        /**
         * Constructs a new DingQueOption.
         * @memberof Game
         * @classdesc Represents a DingQueOption.
         * @implements IDingQueOption
         * @constructor
         * @param {Game.IDingQueOption=} [properties] Properties to set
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
         * @memberof Game.DingQueOption
         * @instance
         */
        DingQueOption.prototype.options = $util.emptyArray;

        /**
         * DingQueOption suggestion.
         * @member {Array.<number>} suggestion
         * @memberof Game.DingQueOption
         * @instance
         */
        DingQueOption.prototype.suggestion = $util.emptyArray;

        /**
         * Creates a new DingQueOption instance using the specified properties.
         * @function create
         * @memberof Game.DingQueOption
         * @static
         * @param {Game.IDingQueOption=} [properties] Properties to set
         * @returns {Game.DingQueOption} DingQueOption instance
         */
        DingQueOption.create = function create(properties) {
            return new DingQueOption(properties);
        };

        /**
         * Encodes the specified DingQueOption message. Does not implicitly {@link Game.DingQueOption.verify|verify} messages.
         * @function encode
         * @memberof Game.DingQueOption
         * @static
         * @param {Game.IDingQueOption} message DingQueOption message or plain object to encode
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
         * Encodes the specified DingQueOption message, length delimited. Does not implicitly {@link Game.DingQueOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DingQueOption
         * @static
         * @param {Game.IDingQueOption} message DingQueOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingQueOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DingQueOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DingQueOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DingQueOption} DingQueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingQueOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DingQueOption();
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
         * @memberof Game.DingQueOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DingQueOption} DingQueOption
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
         * @memberof Game.DingQueOption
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

    Game.FanPiGuOption = (function() {

        /**
         * Properties of a FanPiGuOption.
         * @memberof Game
         * @interface IFanPiGuOption
         * @property {Array.<number>|null} [cards] FanPiGuOption cards
         */

        /**
         * Constructs a new FanPiGuOption.
         * @memberof Game
         * @classdesc Represents a FanPiGuOption.
         * @implements IFanPiGuOption
         * @constructor
         * @param {Game.IFanPiGuOption=} [properties] Properties to set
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
         * @memberof Game.FanPiGuOption
         * @instance
         */
        FanPiGuOption.prototype.cards = $util.emptyArray;

        /**
         * Creates a new FanPiGuOption instance using the specified properties.
         * @function create
         * @memberof Game.FanPiGuOption
         * @static
         * @param {Game.IFanPiGuOption=} [properties] Properties to set
         * @returns {Game.FanPiGuOption} FanPiGuOption instance
         */
        FanPiGuOption.create = function create(properties) {
            return new FanPiGuOption(properties);
        };

        /**
         * Encodes the specified FanPiGuOption message. Does not implicitly {@link Game.FanPiGuOption.verify|verify} messages.
         * @function encode
         * @memberof Game.FanPiGuOption
         * @static
         * @param {Game.IFanPiGuOption} message FanPiGuOption message or plain object to encode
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
         * Encodes the specified FanPiGuOption message, length delimited. Does not implicitly {@link Game.FanPiGuOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FanPiGuOption
         * @static
         * @param {Game.IFanPiGuOption} message FanPiGuOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanPiGuOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FanPiGuOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FanPiGuOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FanPiGuOption} FanPiGuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanPiGuOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FanPiGuOption();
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
         * @memberof Game.FanPiGuOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FanPiGuOption} FanPiGuOption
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
         * @memberof Game.FanPiGuOption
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

    Game.FixLaizi = (function() {

        /**
         * Properties of a FixLaizi.
         * @memberof Game
         * @interface IFixLaizi
         * @property {number|null} [bankSeatId] FixLaizi bankSeatId
         * @property {Array.<number>|null} [dices] FixLaizi dices
         * @property {Array.<number>|null} [fanCard] FixLaizi fanCard
         * @property {Array.<number>|null} [laizi] FixLaizi laizi
         * @property {Array.<number>|null} [laiziA] FixLaizi laiziA
         * @property {Array.<number>|null} [laiziB] FixLaizi laiziB
         */

        /**
         * Constructs a new FixLaizi.
         * @memberof Game
         * @classdesc Represents a FixLaizi.
         * @implements IFixLaizi
         * @constructor
         * @param {Game.IFixLaizi=} [properties] Properties to set
         */
        function FixLaizi(properties) {
            this.dices = [];
            this.fanCard = [];
            this.laizi = [];
            this.laiziA = [];
            this.laiziB = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FixLaizi bankSeatId.
         * @member {number} bankSeatId
         * @memberof Game.FixLaizi
         * @instance
         */
        FixLaizi.prototype.bankSeatId = 0;

        /**
         * FixLaizi dices.
         * @member {Array.<number>} dices
         * @memberof Game.FixLaizi
         * @instance
         */
        FixLaizi.prototype.dices = $util.emptyArray;

        /**
         * FixLaizi fanCard.
         * @member {Array.<number>} fanCard
         * @memberof Game.FixLaizi
         * @instance
         */
        FixLaizi.prototype.fanCard = $util.emptyArray;

        /**
         * FixLaizi laizi.
         * @member {Array.<number>} laizi
         * @memberof Game.FixLaizi
         * @instance
         */
        FixLaizi.prototype.laizi = $util.emptyArray;

        /**
         * FixLaizi laiziA.
         * @member {Array.<number>} laiziA
         * @memberof Game.FixLaizi
         * @instance
         */
        FixLaizi.prototype.laiziA = $util.emptyArray;

        /**
         * FixLaizi laiziB.
         * @member {Array.<number>} laiziB
         * @memberof Game.FixLaizi
         * @instance
         */
        FixLaizi.prototype.laiziB = $util.emptyArray;

        /**
         * Creates a new FixLaizi instance using the specified properties.
         * @function create
         * @memberof Game.FixLaizi
         * @static
         * @param {Game.IFixLaizi=} [properties] Properties to set
         * @returns {Game.FixLaizi} FixLaizi instance
         */
        FixLaizi.create = function create(properties) {
            return new FixLaizi(properties);
        };

        /**
         * Encodes the specified FixLaizi message. Does not implicitly {@link Game.FixLaizi.verify|verify} messages.
         * @function encode
         * @memberof Game.FixLaizi
         * @static
         * @param {Game.IFixLaizi} message FixLaizi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FixLaizi.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.bankSeatId != null && message.hasOwnProperty("bankSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.bankSeatId);
            if (message.dices != null && message.dices.length)
                for (var i = 0; i < message.dices.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dices[i]);
            if (message.fanCard != null && message.fanCard.length)
                for (var i = 0; i < message.fanCard.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.fanCard[i]);
            if (message.laizi != null && message.laizi.length)
                for (var i = 0; i < message.laizi.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.laizi[i]);
            if (message.laiziA != null && message.laiziA.length)
                for (var i = 0; i < message.laiziA.length; ++i)
                    writer.uint32(/* id 5, wireType 0 =*/40).int32(message.laiziA[i]);
            if (message.laiziB != null && message.laiziB.length)
                for (var i = 0; i < message.laiziB.length; ++i)
                    writer.uint32(/* id 6, wireType 0 =*/48).int32(message.laiziB[i]);
            return writer;
        };

        /**
         * Encodes the specified FixLaizi message, length delimited. Does not implicitly {@link Game.FixLaizi.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FixLaizi
         * @static
         * @param {Game.IFixLaizi} message FixLaizi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FixLaizi.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FixLaizi message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FixLaizi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FixLaizi} FixLaizi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FixLaizi.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FixLaizi();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.bankSeatId = reader.int32();
                    break;
                case 2:
                    if (!(message.dices && message.dices.length))
                        message.dices = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.dices.push(reader.int32());
                    } else
                        message.dices.push(reader.int32());
                    break;
                case 3:
                    if (!(message.fanCard && message.fanCard.length))
                        message.fanCard = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.fanCard.push(reader.int32());
                    } else
                        message.fanCard.push(reader.int32());
                    break;
                case 4:
                    if (!(message.laizi && message.laizi.length))
                        message.laizi = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.laizi.push(reader.int32());
                    } else
                        message.laizi.push(reader.int32());
                    break;
                case 5:
                    if (!(message.laiziA && message.laiziA.length))
                        message.laiziA = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.laiziA.push(reader.int32());
                    } else
                        message.laiziA.push(reader.int32());
                    break;
                case 6:
                    if (!(message.laiziB && message.laiziB.length))
                        message.laiziB = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.laiziB.push(reader.int32());
                    } else
                        message.laiziB.push(reader.int32());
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
         * @memberof Game.FixLaizi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FixLaizi} FixLaizi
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
         * @memberof Game.FixLaizi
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
            if (message.dices != null && message.hasOwnProperty("dices")) {
                if (!Array.isArray(message.dices))
                    return "dices: array expected";
                for (var i = 0; i < message.dices.length; ++i)
                    if (!$util.isInteger(message.dices[i]))
                        return "dices: integer[] expected";
            }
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
            if (message.laiziA != null && message.hasOwnProperty("laiziA")) {
                if (!Array.isArray(message.laiziA))
                    return "laiziA: array expected";
                for (var i = 0; i < message.laiziA.length; ++i)
                    if (!$util.isInteger(message.laiziA[i]))
                        return "laiziA: integer[] expected";
            }
            if (message.laiziB != null && message.hasOwnProperty("laiziB")) {
                if (!Array.isArray(message.laiziB))
                    return "laiziB: array expected";
                for (var i = 0; i < message.laiziB.length; ++i)
                    if (!$util.isInteger(message.laiziB[i]))
                        return "laiziB: integer[] expected";
            }
            return null;
        };

        return FixLaizi;
    })();

    Game.CouZhuang = (function() {

        /**
         * Properties of a CouZhuang.
         * @memberof Game
         * @interface ICouZhuang
         * @property {number|null} [card] CouZhuang card
         */

        /**
         * Constructs a new CouZhuang.
         * @memberof Game
         * @classdesc Represents a CouZhuang.
         * @implements ICouZhuang
         * @constructor
         * @param {Game.ICouZhuang=} [properties] Properties to set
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
         * @memberof Game.CouZhuang
         * @instance
         */
        CouZhuang.prototype.card = 0;

        /**
         * Creates a new CouZhuang instance using the specified properties.
         * @function create
         * @memberof Game.CouZhuang
         * @static
         * @param {Game.ICouZhuang=} [properties] Properties to set
         * @returns {Game.CouZhuang} CouZhuang instance
         */
        CouZhuang.create = function create(properties) {
            return new CouZhuang(properties);
        };

        /**
         * Encodes the specified CouZhuang message. Does not implicitly {@link Game.CouZhuang.verify|verify} messages.
         * @function encode
         * @memberof Game.CouZhuang
         * @static
         * @param {Game.ICouZhuang} message CouZhuang message or plain object to encode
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
         * Encodes the specified CouZhuang message, length delimited. Does not implicitly {@link Game.CouZhuang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.CouZhuang
         * @static
         * @param {Game.ICouZhuang} message CouZhuang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CouZhuang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CouZhuang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.CouZhuang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.CouZhuang} CouZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CouZhuang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.CouZhuang();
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
         * @memberof Game.CouZhuang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.CouZhuang} CouZhuang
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
         * @memberof Game.CouZhuang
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

    Game.FoldCard = (function() {

        /**
         * Properties of a FoldCard.
         * @memberof Game
         * @interface IFoldCard
         * @property {Array.<number>|null} [cards] FoldCard cards
         * @property {number|null} [seatId] FoldCard seatId
         */

        /**
         * Constructs a new FoldCard.
         * @memberof Game
         * @classdesc Represents a FoldCard.
         * @implements IFoldCard
         * @constructor
         * @param {Game.IFoldCard=} [properties] Properties to set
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
         * @memberof Game.FoldCard
         * @instance
         */
        FoldCard.prototype.cards = $util.emptyArray;

        /**
         * FoldCard seatId.
         * @member {number} seatId
         * @memberof Game.FoldCard
         * @instance
         */
        FoldCard.prototype.seatId = 0;

        /**
         * Creates a new FoldCard instance using the specified properties.
         * @function create
         * @memberof Game.FoldCard
         * @static
         * @param {Game.IFoldCard=} [properties] Properties to set
         * @returns {Game.FoldCard} FoldCard instance
         */
        FoldCard.create = function create(properties) {
            return new FoldCard(properties);
        };

        /**
         * Encodes the specified FoldCard message. Does not implicitly {@link Game.FoldCard.verify|verify} messages.
         * @function encode
         * @memberof Game.FoldCard
         * @static
         * @param {Game.IFoldCard} message FoldCard message or plain object to encode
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
         * Encodes the specified FoldCard message, length delimited. Does not implicitly {@link Game.FoldCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FoldCard
         * @static
         * @param {Game.IFoldCard} message FoldCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FoldCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FoldCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FoldCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FoldCard} FoldCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FoldCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FoldCard();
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
         * @memberof Game.FoldCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FoldCard} FoldCard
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
         * @memberof Game.FoldCard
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

    Game.ChouJiangCards = (function() {

        /**
         * Properties of a ChouJiangCards.
         * @memberof Game
         * @interface IChouJiangCards
         * @property {Array.<number>|null} [cards] ChouJiangCards cards
         */

        /**
         * Constructs a new ChouJiangCards.
         * @memberof Game
         * @classdesc Represents a ChouJiangCards.
         * @implements IChouJiangCards
         * @constructor
         * @param {Game.IChouJiangCards=} [properties] Properties to set
         */
        function ChouJiangCards(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChouJiangCards cards.
         * @member {Array.<number>} cards
         * @memberof Game.ChouJiangCards
         * @instance
         */
        ChouJiangCards.prototype.cards = $util.emptyArray;

        /**
         * Creates a new ChouJiangCards instance using the specified properties.
         * @function create
         * @memberof Game.ChouJiangCards
         * @static
         * @param {Game.IChouJiangCards=} [properties] Properties to set
         * @returns {Game.ChouJiangCards} ChouJiangCards instance
         */
        ChouJiangCards.create = function create(properties) {
            return new ChouJiangCards(properties);
        };

        /**
         * Encodes the specified ChouJiangCards message. Does not implicitly {@link Game.ChouJiangCards.verify|verify} messages.
         * @function encode
         * @memberof Game.ChouJiangCards
         * @static
         * @param {Game.IChouJiangCards} message ChouJiangCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChouJiangCards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified ChouJiangCards message, length delimited. Does not implicitly {@link Game.ChouJiangCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ChouJiangCards
         * @static
         * @param {Game.IChouJiangCards} message ChouJiangCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChouJiangCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChouJiangCards message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ChouJiangCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ChouJiangCards} ChouJiangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChouJiangCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ChouJiangCards();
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
         * Decodes a ChouJiangCards message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ChouJiangCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ChouJiangCards} ChouJiangCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChouJiangCards.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChouJiangCards message.
         * @function verify
         * @memberof Game.ChouJiangCards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChouJiangCards.verify = function verify(message) {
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

        return ChouJiangCards;
    })();

    Game.BuHua = (function() {

        /**
         * Properties of a BuHua.
         * @memberof Game
         * @interface IBuHua
         * @property {number|null} [seatId] BuHua seatId
         * @property {Array.<number>|null} [huaCards] BuHua huaCards
         * @property {Array.<number>|null} [newCards] BuHua newCards
         * @property {Array.<number>|null} [newHuaCards] BuHua newHuaCards
         * @property {number|null} [isHuang] BuHua isHuang
         */

        /**
         * Constructs a new BuHua.
         * @memberof Game
         * @classdesc Represents a BuHua.
         * @implements IBuHua
         * @constructor
         * @param {Game.IBuHua=} [properties] Properties to set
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
         * @memberof Game.BuHua
         * @instance
         */
        BuHua.prototype.seatId = 0;

        /**
         * BuHua huaCards.
         * @member {Array.<number>} huaCards
         * @memberof Game.BuHua
         * @instance
         */
        BuHua.prototype.huaCards = $util.emptyArray;

        /**
         * BuHua newCards.
         * @member {Array.<number>} newCards
         * @memberof Game.BuHua
         * @instance
         */
        BuHua.prototype.newCards = $util.emptyArray;

        /**
         * BuHua newHuaCards.
         * @member {Array.<number>} newHuaCards
         * @memberof Game.BuHua
         * @instance
         */
        BuHua.prototype.newHuaCards = $util.emptyArray;

        /**
         * BuHua isHuang.
         * @member {number} isHuang
         * @memberof Game.BuHua
         * @instance
         */
        BuHua.prototype.isHuang = 0;

        /**
         * Creates a new BuHua instance using the specified properties.
         * @function create
         * @memberof Game.BuHua
         * @static
         * @param {Game.IBuHua=} [properties] Properties to set
         * @returns {Game.BuHua} BuHua instance
         */
        BuHua.create = function create(properties) {
            return new BuHua(properties);
        };

        /**
         * Encodes the specified BuHua message. Does not implicitly {@link Game.BuHua.verify|verify} messages.
         * @function encode
         * @memberof Game.BuHua
         * @static
         * @param {Game.IBuHua} message BuHua message or plain object to encode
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
            if (message.isHuang != null && message.hasOwnProperty("isHuang"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.isHuang);
            return writer;
        };

        /**
         * Encodes the specified BuHua message, length delimited. Does not implicitly {@link Game.BuHua.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.BuHua
         * @static
         * @param {Game.IBuHua} message BuHua message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BuHua.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BuHua message from the specified reader or buffer.
         * @function decode
         * @memberof Game.BuHua
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.BuHua} BuHua
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BuHua.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.BuHua();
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
                case 5:
                    message.isHuang = reader.int32();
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
         * @memberof Game.BuHua
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.BuHua} BuHua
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
         * @memberof Game.BuHua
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
            if (message.isHuang != null && message.hasOwnProperty("isHuang"))
                if (!$util.isInteger(message.isHuang))
                    return "isHuang: integer expected";
            return null;
        };

        return BuHua;
    })();

    Game.ExChangeCardOption = (function() {

        /**
         * Properties of an ExChangeCardOption.
         * @memberof Game
         * @interface IExChangeCardOption
         * @property {Array.<number>|null} [cardList] ExChangeCardOption cardList
         */

        /**
         * Constructs a new ExChangeCardOption.
         * @memberof Game
         * @classdesc Represents an ExChangeCardOption.
         * @implements IExChangeCardOption
         * @constructor
         * @param {Game.IExChangeCardOption=} [properties] Properties to set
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
         * @memberof Game.ExChangeCardOption
         * @instance
         */
        ExChangeCardOption.prototype.cardList = $util.emptyArray;

        /**
         * Creates a new ExChangeCardOption instance using the specified properties.
         * @function create
         * @memberof Game.ExChangeCardOption
         * @static
         * @param {Game.IExChangeCardOption=} [properties] Properties to set
         * @returns {Game.ExChangeCardOption} ExChangeCardOption instance
         */
        ExChangeCardOption.create = function create(properties) {
            return new ExChangeCardOption(properties);
        };

        /**
         * Encodes the specified ExChangeCardOption message. Does not implicitly {@link Game.ExChangeCardOption.verify|verify} messages.
         * @function encode
         * @memberof Game.ExChangeCardOption
         * @static
         * @param {Game.IExChangeCardOption} message ExChangeCardOption message or plain object to encode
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
         * Encodes the specified ExChangeCardOption message, length delimited. Does not implicitly {@link Game.ExChangeCardOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ExChangeCardOption
         * @static
         * @param {Game.IExChangeCardOption} message ExChangeCardOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ExChangeCardOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ExChangeCardOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ExChangeCardOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ExChangeCardOption} ExChangeCardOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ExChangeCardOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ExChangeCardOption();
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
         * @memberof Game.ExChangeCardOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ExChangeCardOption} ExChangeCardOption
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
         * @memberof Game.ExChangeCardOption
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

    Game.UserExChangeCard = (function() {

        /**
         * Properties of a UserExChangeCard.
         * @memberof Game
         * @interface IUserExChangeCard
         * @property {number|null} [seatId] UserExChangeCard seatId
         * @property {number|Long|null} [userId] UserExChangeCard userId
         * @property {Array.<number>|null} [cardList] UserExChangeCard cardList
         */

        /**
         * Constructs a new UserExChangeCard.
         * @memberof Game
         * @classdesc Represents a UserExChangeCard.
         * @implements IUserExChangeCard
         * @constructor
         * @param {Game.IUserExChangeCard=} [properties] Properties to set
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
         * @memberof Game.UserExChangeCard
         * @instance
         */
        UserExChangeCard.prototype.seatId = 0;

        /**
         * UserExChangeCard userId.
         * @member {number|Long} userId
         * @memberof Game.UserExChangeCard
         * @instance
         */
        UserExChangeCard.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserExChangeCard cardList.
         * @member {Array.<number>} cardList
         * @memberof Game.UserExChangeCard
         * @instance
         */
        UserExChangeCard.prototype.cardList = $util.emptyArray;

        /**
         * Creates a new UserExChangeCard instance using the specified properties.
         * @function create
         * @memberof Game.UserExChangeCard
         * @static
         * @param {Game.IUserExChangeCard=} [properties] Properties to set
         * @returns {Game.UserExChangeCard} UserExChangeCard instance
         */
        UserExChangeCard.create = function create(properties) {
            return new UserExChangeCard(properties);
        };

        /**
         * Encodes the specified UserExChangeCard message. Does not implicitly {@link Game.UserExChangeCard.verify|verify} messages.
         * @function encode
         * @memberof Game.UserExChangeCard
         * @static
         * @param {Game.IUserExChangeCard} message UserExChangeCard message or plain object to encode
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
         * Encodes the specified UserExChangeCard message, length delimited. Does not implicitly {@link Game.UserExChangeCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserExChangeCard
         * @static
         * @param {Game.IUserExChangeCard} message UserExChangeCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserExChangeCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserExChangeCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserExChangeCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserExChangeCard} UserExChangeCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserExChangeCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserExChangeCard();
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
         * @memberof Game.UserExChangeCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserExChangeCard} UserExChangeCard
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
         * @memberof Game.UserExChangeCard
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

    Game.ShuaiQiang = (function() {

        /**
         * Properties of a ShuaiQiang.
         * @memberof Game
         * @interface IShuaiQiang
         * @property {number|null} [seatId] ShuaiQiang seatId
         * @property {number|Long|null} [userId] ShuaiQiang userId
         * @property {number|null} [card] ShuaiQiang card
         * @property {Array.<number>|null} [cardList] ShuaiQiang cardList
         * @property {number|null} [huang] ShuaiQiang huang
         */

        /**
         * Constructs a new ShuaiQiang.
         * @memberof Game
         * @classdesc Represents a ShuaiQiang.
         * @implements IShuaiQiang
         * @constructor
         * @param {Game.IShuaiQiang=} [properties] Properties to set
         */
        function ShuaiQiang(properties) {
            this.cardList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ShuaiQiang seatId.
         * @member {number} seatId
         * @memberof Game.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.seatId = 0;

        /**
         * ShuaiQiang userId.
         * @member {number|Long} userId
         * @memberof Game.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ShuaiQiang card.
         * @member {number} card
         * @memberof Game.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.card = 0;

        /**
         * ShuaiQiang cardList.
         * @member {Array.<number>} cardList
         * @memberof Game.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.cardList = $util.emptyArray;

        /**
         * ShuaiQiang huang.
         * @member {number} huang
         * @memberof Game.ShuaiQiang
         * @instance
         */
        ShuaiQiang.prototype.huang = 0;

        /**
         * Creates a new ShuaiQiang instance using the specified properties.
         * @function create
         * @memberof Game.ShuaiQiang
         * @static
         * @param {Game.IShuaiQiang=} [properties] Properties to set
         * @returns {Game.ShuaiQiang} ShuaiQiang instance
         */
        ShuaiQiang.create = function create(properties) {
            return new ShuaiQiang(properties);
        };

        /**
         * Encodes the specified ShuaiQiang message. Does not implicitly {@link Game.ShuaiQiang.verify|verify} messages.
         * @function encode
         * @memberof Game.ShuaiQiang
         * @static
         * @param {Game.IShuaiQiang} message ShuaiQiang message or plain object to encode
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
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.card);
            if (message.cardList != null && message.cardList.length)
                for (var i = 0; i < message.cardList.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.cardList[i]);
            if (message.huang != null && message.hasOwnProperty("huang"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.huang);
            return writer;
        };

        /**
         * Encodes the specified ShuaiQiang message, length delimited. Does not implicitly {@link Game.ShuaiQiang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ShuaiQiang
         * @static
         * @param {Game.IShuaiQiang} message ShuaiQiang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ShuaiQiang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ShuaiQiang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ShuaiQiang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ShuaiQiang} ShuaiQiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ShuaiQiang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ShuaiQiang();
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
                    if (!(message.cardList && message.cardList.length))
                        message.cardList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardList.push(reader.int32());
                    } else
                        message.cardList.push(reader.int32());
                    break;
                case 5:
                    message.huang = reader.int32();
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
         * @memberof Game.ShuaiQiang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ShuaiQiang} ShuaiQiang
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
         * @memberof Game.ShuaiQiang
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
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.cardList != null && message.hasOwnProperty("cardList")) {
                if (!Array.isArray(message.cardList))
                    return "cardList: array expected";
                for (var i = 0; i < message.cardList.length; ++i)
                    if (!$util.isInteger(message.cardList[i]))
                        return "cardList: integer[] expected";
            }
            if (message.huang != null && message.hasOwnProperty("huang"))
                if (!$util.isInteger(message.huang))
                    return "huang: integer expected";
            return null;
        };

        return ShuaiQiang;
    })();

    Game.DiTing = (function() {

        /**
         * Properties of a DiTing.
         * @memberof Game
         * @interface IDiTing
         * @property {number|null} [seatId] DiTing seatId
         * @property {number|Long|null} [userId] DiTing userId
         * @property {number|null} [timePass] DiTing timePass
         * @property {Array.<Common.IOpGroup>|null} [opGroups] DiTing opGroups
         */

        /**
         * Constructs a new DiTing.
         * @memberof Game
         * @classdesc Represents a DiTing.
         * @implements IDiTing
         * @constructor
         * @param {Game.IDiTing=} [properties] Properties to set
         */
        function DiTing(properties) {
            this.opGroups = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DiTing seatId.
         * @member {number} seatId
         * @memberof Game.DiTing
         * @instance
         */
        DiTing.prototype.seatId = 0;

        /**
         * DiTing userId.
         * @member {number|Long} userId
         * @memberof Game.DiTing
         * @instance
         */
        DiTing.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * DiTing timePass.
         * @member {number} timePass
         * @memberof Game.DiTing
         * @instance
         */
        DiTing.prototype.timePass = 0;

        /**
         * DiTing opGroups.
         * @member {Array.<Common.IOpGroup>} opGroups
         * @memberof Game.DiTing
         * @instance
         */
        DiTing.prototype.opGroups = $util.emptyArray;

        /**
         * Creates a new DiTing instance using the specified properties.
         * @function create
         * @memberof Game.DiTing
         * @static
         * @param {Game.IDiTing=} [properties] Properties to set
         * @returns {Game.DiTing} DiTing instance
         */
        DiTing.create = function create(properties) {
            return new DiTing(properties);
        };

        /**
         * Encodes the specified DiTing message. Does not implicitly {@link Game.DiTing.verify|verify} messages.
         * @function encode
         * @memberof Game.DiTing
         * @static
         * @param {Game.IDiTing} message DiTing message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DiTing.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.timePass);
            if (message.opGroups != null && message.opGroups.length)
                for (var i = 0; i < message.opGroups.length; ++i)
                    $root.Common.OpGroup.encode(message.opGroups[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DiTing message, length delimited. Does not implicitly {@link Game.DiTing.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DiTing
         * @static
         * @param {Game.IDiTing} message DiTing message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DiTing.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DiTing message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DiTing
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DiTing} DiTing
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DiTing.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DiTing();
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
                    message.timePass = reader.int32();
                    break;
                case 4:
                    if (!(message.opGroups && message.opGroups.length))
                        message.opGroups = [];
                    message.opGroups.push($root.Common.OpGroup.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DiTing message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.DiTing
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DiTing} DiTing
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DiTing.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DiTing message.
         * @function verify
         * @memberof Game.DiTing
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DiTing.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                if (!$util.isInteger(message.timePass))
                    return "timePass: integer expected";
            if (message.opGroups != null && message.hasOwnProperty("opGroups")) {
                if (!Array.isArray(message.opGroups))
                    return "opGroups: array expected";
                for (var i = 0; i < message.opGroups.length; ++i) {
                    var error = $root.Common.OpGroup.verify(message.opGroups[i]);
                    if (error)
                        return "opGroups." + error;
                }
            }
            return null;
        };

        return DiTing;
    })();

    Game.WaitSomeTime = (function() {

        /**
         * Properties of a WaitSomeTime.
         * @memberof Game
         * @interface IWaitSomeTime
         * @property {number|null} [seatId] WaitSomeTime seatId
         * @property {number|Long|null} [userId] WaitSomeTime userId
         * @property {number|null} [timePass] WaitSomeTime timePass
         */

        /**
         * Constructs a new WaitSomeTime.
         * @memberof Game
         * @classdesc Represents a WaitSomeTime.
         * @implements IWaitSomeTime
         * @constructor
         * @param {Game.IWaitSomeTime=} [properties] Properties to set
         */
        function WaitSomeTime(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * WaitSomeTime seatId.
         * @member {number} seatId
         * @memberof Game.WaitSomeTime
         * @instance
         */
        WaitSomeTime.prototype.seatId = 0;

        /**
         * WaitSomeTime userId.
         * @member {number|Long} userId
         * @memberof Game.WaitSomeTime
         * @instance
         */
        WaitSomeTime.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * WaitSomeTime timePass.
         * @member {number} timePass
         * @memberof Game.WaitSomeTime
         * @instance
         */
        WaitSomeTime.prototype.timePass = 0;

        /**
         * Creates a new WaitSomeTime instance using the specified properties.
         * @function create
         * @memberof Game.WaitSomeTime
         * @static
         * @param {Game.IWaitSomeTime=} [properties] Properties to set
         * @returns {Game.WaitSomeTime} WaitSomeTime instance
         */
        WaitSomeTime.create = function create(properties) {
            return new WaitSomeTime(properties);
        };

        /**
         * Encodes the specified WaitSomeTime message. Does not implicitly {@link Game.WaitSomeTime.verify|verify} messages.
         * @function encode
         * @memberof Game.WaitSomeTime
         * @static
         * @param {Game.IWaitSomeTime} message WaitSomeTime message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WaitSomeTime.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.timePass);
            return writer;
        };

        /**
         * Encodes the specified WaitSomeTime message, length delimited. Does not implicitly {@link Game.WaitSomeTime.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.WaitSomeTime
         * @static
         * @param {Game.IWaitSomeTime} message WaitSomeTime message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WaitSomeTime.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a WaitSomeTime message from the specified reader or buffer.
         * @function decode
         * @memberof Game.WaitSomeTime
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.WaitSomeTime} WaitSomeTime
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WaitSomeTime.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.WaitSomeTime();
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
                    message.timePass = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a WaitSomeTime message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.WaitSomeTime
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.WaitSomeTime} WaitSomeTime
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WaitSomeTime.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a WaitSomeTime message.
         * @function verify
         * @memberof Game.WaitSomeTime
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        WaitSomeTime.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                if (!$util.isInteger(message.timePass))
                    return "timePass: integer expected";
            return null;
        };

        return WaitSomeTime;
    })();

    Game.MaiDuanMenUser = (function() {

        /**
         * Properties of a MaiDuanMenUser.
         * @memberof Game
         * @interface IMaiDuanMenUser
         * @property {number|null} [seatId] MaiDuanMenUser seatId
         * @property {Array.<number>|null} [dices] MaiDuanMenUser dices
         */

        /**
         * Constructs a new MaiDuanMenUser.
         * @memberof Game
         * @classdesc Represents a MaiDuanMenUser.
         * @implements IMaiDuanMenUser
         * @constructor
         * @param {Game.IMaiDuanMenUser=} [properties] Properties to set
         */
        function MaiDuanMenUser(properties) {
            this.dices = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MaiDuanMenUser seatId.
         * @member {number} seatId
         * @memberof Game.MaiDuanMenUser
         * @instance
         */
        MaiDuanMenUser.prototype.seatId = 0;

        /**
         * MaiDuanMenUser dices.
         * @member {Array.<number>} dices
         * @memberof Game.MaiDuanMenUser
         * @instance
         */
        MaiDuanMenUser.prototype.dices = $util.emptyArray;

        /**
         * Creates a new MaiDuanMenUser instance using the specified properties.
         * @function create
         * @memberof Game.MaiDuanMenUser
         * @static
         * @param {Game.IMaiDuanMenUser=} [properties] Properties to set
         * @returns {Game.MaiDuanMenUser} MaiDuanMenUser instance
         */
        MaiDuanMenUser.create = function create(properties) {
            return new MaiDuanMenUser(properties);
        };

        /**
         * Encodes the specified MaiDuanMenUser message. Does not implicitly {@link Game.MaiDuanMenUser.verify|verify} messages.
         * @function encode
         * @memberof Game.MaiDuanMenUser
         * @static
         * @param {Game.IMaiDuanMenUser} message MaiDuanMenUser message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenUser.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.dices != null && message.dices.length)
                for (var i = 0; i < message.dices.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.dices[i]);
            return writer;
        };

        /**
         * Encodes the specified MaiDuanMenUser message, length delimited. Does not implicitly {@link Game.MaiDuanMenUser.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.MaiDuanMenUser
         * @static
         * @param {Game.IMaiDuanMenUser} message MaiDuanMenUser message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenUser.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MaiDuanMenUser message from the specified reader or buffer.
         * @function decode
         * @memberof Game.MaiDuanMenUser
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.MaiDuanMenUser} MaiDuanMenUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiDuanMenUser.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.MaiDuanMenUser();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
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
         * Decodes a MaiDuanMenUser message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.MaiDuanMenUser
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.MaiDuanMenUser} MaiDuanMenUser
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
         * @memberof Game.MaiDuanMenUser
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
            if (message.dices != null && message.hasOwnProperty("dices")) {
                if (!Array.isArray(message.dices))
                    return "dices: array expected";
                for (var i = 0; i < message.dices.length; ++i)
                    if (!$util.isInteger(message.dices[i]))
                        return "dices: integer[] expected";
            }
            return null;
        };

        return MaiDuanMenUser;
    })();

    Game.MaiDuanMenResult = (function() {

        /**
         * Properties of a MaiDuanMenResult.
         * @memberof Game
         * @interface IMaiDuanMenResult
         * @property {number|null} [seatId] MaiDuanMenResult seatId
         * @property {number|null} [option] MaiDuanMenResult option
         */

        /**
         * Constructs a new MaiDuanMenResult.
         * @memberof Game
         * @classdesc Represents a MaiDuanMenResult.
         * @implements IMaiDuanMenResult
         * @constructor
         * @param {Game.IMaiDuanMenResult=} [properties] Properties to set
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
         * @memberof Game.MaiDuanMenResult
         * @instance
         */
        MaiDuanMenResult.prototype.seatId = 0;

        /**
         * MaiDuanMenResult option.
         * @member {number} option
         * @memberof Game.MaiDuanMenResult
         * @instance
         */
        MaiDuanMenResult.prototype.option = 0;

        /**
         * Creates a new MaiDuanMenResult instance using the specified properties.
         * @function create
         * @memberof Game.MaiDuanMenResult
         * @static
         * @param {Game.IMaiDuanMenResult=} [properties] Properties to set
         * @returns {Game.MaiDuanMenResult} MaiDuanMenResult instance
         */
        MaiDuanMenResult.create = function create(properties) {
            return new MaiDuanMenResult(properties);
        };

        /**
         * Encodes the specified MaiDuanMenResult message. Does not implicitly {@link Game.MaiDuanMenResult.verify|verify} messages.
         * @function encode
         * @memberof Game.MaiDuanMenResult
         * @static
         * @param {Game.IMaiDuanMenResult} message MaiDuanMenResult message or plain object to encode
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
         * Encodes the specified MaiDuanMenResult message, length delimited. Does not implicitly {@link Game.MaiDuanMenResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.MaiDuanMenResult
         * @static
         * @param {Game.IMaiDuanMenResult} message MaiDuanMenResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiDuanMenResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MaiDuanMenResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.MaiDuanMenResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.MaiDuanMenResult} MaiDuanMenResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiDuanMenResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.MaiDuanMenResult();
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
         * @memberof Game.MaiDuanMenResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.MaiDuanMenResult} MaiDuanMenResult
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
         * @memberof Game.MaiDuanMenResult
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

    Game.XiaZhuOption = (function() {

        /**
         * Properties of a XiaZhuOption.
         * @memberof Game
         * @interface IXiaZhuOption
         * @property {number|null} [type] XiaZhuOption type
         * @property {Array.<number>|null} [options] XiaZhuOption options
         * @property {Array.<number>|null} [limit] XiaZhuOption limit
         * @property {number|null} [limitType] XiaZhuOption limitType
         */

        /**
         * Constructs a new XiaZhuOption.
         * @memberof Game
         * @classdesc Represents a XiaZhuOption.
         * @implements IXiaZhuOption
         * @constructor
         * @param {Game.IXiaZhuOption=} [properties] Properties to set
         */
        function XiaZhuOption(properties) {
            this.options = [];
            this.limit = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * XiaZhuOption type.
         * @member {number} type
         * @memberof Game.XiaZhuOption
         * @instance
         */
        XiaZhuOption.prototype.type = 0;

        /**
         * XiaZhuOption options.
         * @member {Array.<number>} options
         * @memberof Game.XiaZhuOption
         * @instance
         */
        XiaZhuOption.prototype.options = $util.emptyArray;

        /**
         * XiaZhuOption limit.
         * @member {Array.<number>} limit
         * @memberof Game.XiaZhuOption
         * @instance
         */
        XiaZhuOption.prototype.limit = $util.emptyArray;

        /**
         * XiaZhuOption limitType.
         * @member {number} limitType
         * @memberof Game.XiaZhuOption
         * @instance
         */
        XiaZhuOption.prototype.limitType = 0;

        /**
         * Creates a new XiaZhuOption instance using the specified properties.
         * @function create
         * @memberof Game.XiaZhuOption
         * @static
         * @param {Game.IXiaZhuOption=} [properties] Properties to set
         * @returns {Game.XiaZhuOption} XiaZhuOption instance
         */
        XiaZhuOption.create = function create(properties) {
            return new XiaZhuOption(properties);
        };

        /**
         * Encodes the specified XiaZhuOption message. Does not implicitly {@link Game.XiaZhuOption.verify|verify} messages.
         * @function encode
         * @memberof Game.XiaZhuOption
         * @static
         * @param {Game.IXiaZhuOption} message XiaZhuOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        XiaZhuOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.type != null && message.hasOwnProperty("type"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.options[i]);
            if (message.limit != null && message.limit.length)
                for (var i = 0; i < message.limit.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.limit[i]);
            if (message.limitType != null && message.hasOwnProperty("limitType"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.limitType);
            return writer;
        };

        /**
         * Encodes the specified XiaZhuOption message, length delimited. Does not implicitly {@link Game.XiaZhuOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.XiaZhuOption
         * @static
         * @param {Game.IXiaZhuOption} message XiaZhuOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        XiaZhuOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a XiaZhuOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.XiaZhuOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.XiaZhuOption} XiaZhuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        XiaZhuOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.XiaZhuOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.type = reader.int32();
                    break;
                case 2:
                    if (!(message.options && message.options.length))
                        message.options = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.options.push(reader.int32());
                    } else
                        message.options.push(reader.int32());
                    break;
                case 3:
                    if (!(message.limit && message.limit.length))
                        message.limit = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.limit.push(reader.int32());
                    } else
                        message.limit.push(reader.int32());
                    break;
                case 4:
                    message.limitType = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a XiaZhuOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.XiaZhuOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.XiaZhuOption} XiaZhuOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        XiaZhuOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a XiaZhuOption message.
         * @function verify
         * @memberof Game.XiaZhuOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        XiaZhuOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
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
            if (message.limitType != null && message.hasOwnProperty("limitType"))
                if (!$util.isInteger(message.limitType))
                    return "limitType: integer expected";
            return null;
        };

        return XiaZhuOption;
    })();

    Game.UserXiaZhu = (function() {

        /**
         * Properties of a UserXiaZhu.
         * @memberof Game
         * @interface IUserXiaZhu
         * @property {number|null} [seatId] UserXiaZhu seatId
         * @property {number|null} [option] UserXiaZhu option
         * @property {number|null} [theSeatId] UserXiaZhu theSeatId
         * @property {number|null} [type] UserXiaZhu type
         */

        /**
         * Constructs a new UserXiaZhu.
         * @memberof Game
         * @classdesc Represents a UserXiaZhu.
         * @implements IUserXiaZhu
         * @constructor
         * @param {Game.IUserXiaZhu=} [properties] Properties to set
         */
        function UserXiaZhu(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserXiaZhu seatId.
         * @member {number} seatId
         * @memberof Game.UserXiaZhu
         * @instance
         */
        UserXiaZhu.prototype.seatId = 0;

        /**
         * UserXiaZhu option.
         * @member {number} option
         * @memberof Game.UserXiaZhu
         * @instance
         */
        UserXiaZhu.prototype.option = 0;

        /**
         * UserXiaZhu theSeatId.
         * @member {number} theSeatId
         * @memberof Game.UserXiaZhu
         * @instance
         */
        UserXiaZhu.prototype.theSeatId = 0;

        /**
         * UserXiaZhu type.
         * @member {number} type
         * @memberof Game.UserXiaZhu
         * @instance
         */
        UserXiaZhu.prototype.type = 0;

        /**
         * Creates a new UserXiaZhu instance using the specified properties.
         * @function create
         * @memberof Game.UserXiaZhu
         * @static
         * @param {Game.IUserXiaZhu=} [properties] Properties to set
         * @returns {Game.UserXiaZhu} UserXiaZhu instance
         */
        UserXiaZhu.create = function create(properties) {
            return new UserXiaZhu(properties);
        };

        /**
         * Encodes the specified UserXiaZhu message. Does not implicitly {@link Game.UserXiaZhu.verify|verify} messages.
         * @function encode
         * @memberof Game.UserXiaZhu
         * @static
         * @param {Game.IUserXiaZhu} message UserXiaZhu message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserXiaZhu.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.option != null && message.hasOwnProperty("option"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.option);
            if (message.theSeatId != null && message.hasOwnProperty("theSeatId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.theSeatId);
            if (message.type != null && message.hasOwnProperty("type"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.type);
            return writer;
        };

        /**
         * Encodes the specified UserXiaZhu message, length delimited. Does not implicitly {@link Game.UserXiaZhu.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserXiaZhu
         * @static
         * @param {Game.IUserXiaZhu} message UserXiaZhu message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserXiaZhu.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserXiaZhu message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserXiaZhu
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserXiaZhu} UserXiaZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserXiaZhu.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserXiaZhu();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.option = reader.int32();
                    break;
                case 3:
                    message.theSeatId = reader.int32();
                    break;
                case 4:
                    message.type = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserXiaZhu message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserXiaZhu
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserXiaZhu} UserXiaZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserXiaZhu.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserXiaZhu message.
         * @function verify
         * @memberof Game.UserXiaZhu
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserXiaZhu.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.option != null && message.hasOwnProperty("option"))
                if (!$util.isInteger(message.option))
                    return "option: integer expected";
            if (message.theSeatId != null && message.hasOwnProperty("theSeatId"))
                if (!$util.isInteger(message.theSeatId))
                    return "theSeatId: integer expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            return null;
        };

        return UserXiaZhu;
    })();

    Game.PlayingJiType = (function() {

        /**
         * Properties of a PlayingJiType.
         * @memberof Game
         * @interface IPlayingJiType
         * @property {number|null} [type] PlayingJiType type
         * @property {number|null} [cardSeatId] PlayingJiType cardSeatId
         * @property {number|null} [doSeatId] PlayingJiType doSeatId
         * @property {number|null} [card] PlayingJiType card
         * @property {number|null} [jiType] PlayingJiType jiType
         */

        /**
         * Constructs a new PlayingJiType.
         * @memberof Game
         * @classdesc Represents a PlayingJiType.
         * @implements IPlayingJiType
         * @constructor
         * @param {Game.IPlayingJiType=} [properties] Properties to set
         */
        function PlayingJiType(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayingJiType type.
         * @member {number} type
         * @memberof Game.PlayingJiType
         * @instance
         */
        PlayingJiType.prototype.type = 0;

        /**
         * PlayingJiType cardSeatId.
         * @member {number} cardSeatId
         * @memberof Game.PlayingJiType
         * @instance
         */
        PlayingJiType.prototype.cardSeatId = 0;

        /**
         * PlayingJiType doSeatId.
         * @member {number} doSeatId
         * @memberof Game.PlayingJiType
         * @instance
         */
        PlayingJiType.prototype.doSeatId = 0;

        /**
         * PlayingJiType card.
         * @member {number} card
         * @memberof Game.PlayingJiType
         * @instance
         */
        PlayingJiType.prototype.card = 0;

        /**
         * PlayingJiType jiType.
         * @member {number} jiType
         * @memberof Game.PlayingJiType
         * @instance
         */
        PlayingJiType.prototype.jiType = 0;

        /**
         * Creates a new PlayingJiType instance using the specified properties.
         * @function create
         * @memberof Game.PlayingJiType
         * @static
         * @param {Game.IPlayingJiType=} [properties] Properties to set
         * @returns {Game.PlayingJiType} PlayingJiType instance
         */
        PlayingJiType.create = function create(properties) {
            return new PlayingJiType(properties);
        };

        /**
         * Encodes the specified PlayingJiType message. Does not implicitly {@link Game.PlayingJiType.verify|verify} messages.
         * @function encode
         * @memberof Game.PlayingJiType
         * @static
         * @param {Game.IPlayingJiType} message PlayingJiType message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayingJiType.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.type != null && message.hasOwnProperty("type"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.cardSeatId);
            if (message.doSeatId != null && message.hasOwnProperty("doSeatId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.doSeatId);
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.card);
            if (message.jiType != null && message.hasOwnProperty("jiType"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.jiType);
            return writer;
        };

        /**
         * Encodes the specified PlayingJiType message, length delimited. Does not implicitly {@link Game.PlayingJiType.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PlayingJiType
         * @static
         * @param {Game.IPlayingJiType} message PlayingJiType message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayingJiType.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlayingJiType message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PlayingJiType
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PlayingJiType} PlayingJiType
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayingJiType.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PlayingJiType();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.type = reader.int32();
                    break;
                case 2:
                    message.cardSeatId = reader.int32();
                    break;
                case 3:
                    message.doSeatId = reader.int32();
                    break;
                case 4:
                    message.card = reader.int32();
                    break;
                case 5:
                    message.jiType = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlayingJiType message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.PlayingJiType
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PlayingJiType} PlayingJiType
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayingJiType.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayingJiType message.
         * @function verify
         * @memberof Game.PlayingJiType
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayingJiType.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.cardSeatId != null && message.hasOwnProperty("cardSeatId"))
                if (!$util.isInteger(message.cardSeatId))
                    return "cardSeatId: integer expected";
            if (message.doSeatId != null && message.hasOwnProperty("doSeatId"))
                if (!$util.isInteger(message.doSeatId))
                    return "doSeatId: integer expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.jiType != null && message.hasOwnProperty("jiType"))
                if (!$util.isInteger(message.jiType))
                    return "jiType: integer expected";
            return null;
        };

        return PlayingJiType;
    })();

    Game.UserChaQue = (function() {

        /**
         * Properties of a UserChaQue.
         * @memberof Game
         * @interface IUserChaQue
         * @property {Array.<Game.IQueOption>|null} [options] UserChaQue options
         */

        /**
         * Constructs a new UserChaQue.
         * @memberof Game
         * @classdesc Represents a UserChaQue.
         * @implements IUserChaQue
         * @constructor
         * @param {Game.IUserChaQue=} [properties] Properties to set
         */
        function UserChaQue(properties) {
            this.options = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserChaQue options.
         * @member {Array.<Game.IQueOption>} options
         * @memberof Game.UserChaQue
         * @instance
         */
        UserChaQue.prototype.options = $util.emptyArray;

        /**
         * Creates a new UserChaQue instance using the specified properties.
         * @function create
         * @memberof Game.UserChaQue
         * @static
         * @param {Game.IUserChaQue=} [properties] Properties to set
         * @returns {Game.UserChaQue} UserChaQue instance
         */
        UserChaQue.create = function create(properties) {
            return new UserChaQue(properties);
        };

        /**
         * Encodes the specified UserChaQue message. Does not implicitly {@link Game.UserChaQue.verify|verify} messages.
         * @function encode
         * @memberof Game.UserChaQue
         * @static
         * @param {Game.IUserChaQue} message UserChaQue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserChaQue.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    $root.Game.QueOption.encode(message.options[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified UserChaQue message, length delimited. Does not implicitly {@link Game.UserChaQue.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserChaQue
         * @static
         * @param {Game.IUserChaQue} message UserChaQue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserChaQue.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserChaQue message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserChaQue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserChaQue} UserChaQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserChaQue.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserChaQue();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.options && message.options.length))
                        message.options = [];
                    message.options.push($root.Game.QueOption.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserChaQue message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserChaQue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserChaQue} UserChaQue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserChaQue.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserChaQue message.
         * @function verify
         * @memberof Game.UserChaQue
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserChaQue.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.options != null && message.hasOwnProperty("options")) {
                if (!Array.isArray(message.options))
                    return "options: array expected";
                for (var i = 0; i < message.options.length; ++i) {
                    var error = $root.Game.QueOption.verify(message.options[i]);
                    if (error)
                        return "options." + error;
                }
            }
            return null;
        };

        return UserChaQue;
    })();

    Game.QueOption = (function() {

        /**
         * Properties of a QueOption.
         * @memberof Game
         * @interface IQueOption
         * @property {number|null} [isQue] QueOption isQue
         * @property {number|null} [seatId] QueOption seatId
         */

        /**
         * Constructs a new QueOption.
         * @memberof Game
         * @classdesc Represents a QueOption.
         * @implements IQueOption
         * @constructor
         * @param {Game.IQueOption=} [properties] Properties to set
         */
        function QueOption(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QueOption isQue.
         * @member {number} isQue
         * @memberof Game.QueOption
         * @instance
         */
        QueOption.prototype.isQue = 0;

        /**
         * QueOption seatId.
         * @member {number} seatId
         * @memberof Game.QueOption
         * @instance
         */
        QueOption.prototype.seatId = 0;

        /**
         * Creates a new QueOption instance using the specified properties.
         * @function create
         * @memberof Game.QueOption
         * @static
         * @param {Game.IQueOption=} [properties] Properties to set
         * @returns {Game.QueOption} QueOption instance
         */
        QueOption.create = function create(properties) {
            return new QueOption(properties);
        };

        /**
         * Encodes the specified QueOption message. Does not implicitly {@link Game.QueOption.verify|verify} messages.
         * @function encode
         * @memberof Game.QueOption
         * @static
         * @param {Game.IQueOption} message QueOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QueOption.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.isQue != null && message.hasOwnProperty("isQue"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.isQue);
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seatId);
            return writer;
        };

        /**
         * Encodes the specified QueOption message, length delimited. Does not implicitly {@link Game.QueOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.QueOption
         * @static
         * @param {Game.IQueOption} message QueOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QueOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QueOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.QueOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.QueOption} QueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QueOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.QueOption();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.isQue = reader.int32();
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
         * Decodes a QueOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.QueOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.QueOption} QueOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QueOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QueOption message.
         * @function verify
         * @memberof Game.QueOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QueOption.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.isQue != null && message.hasOwnProperty("isQue"))
                if (!$util.isInteger(message.isQue))
                    return "isQue: integer expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            return null;
        };

        return QueOption;
    })();

    Game.fanCardData = (function() {

        /**
         * Properties of a fanCardData.
         * @memberof Game
         * @interface IfanCardData
         * @property {number|null} [card] fanCardData card
         * @property {number|null} [shangCard] fanCardData shangCard
         * @property {number|null} [xiaCard] fanCardData xiaCard
         * @property {string|null} [jiTypeName] fanCardData jiTypeName
         */

        /**
         * Constructs a new fanCardData.
         * @memberof Game
         * @classdesc Represents a fanCardData.
         * @implements IfanCardData
         * @constructor
         * @param {Game.IfanCardData=} [properties] Properties to set
         */
        function fanCardData(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * fanCardData card.
         * @member {number} card
         * @memberof Game.fanCardData
         * @instance
         */
        fanCardData.prototype.card = 0;

        /**
         * fanCardData shangCard.
         * @member {number} shangCard
         * @memberof Game.fanCardData
         * @instance
         */
        fanCardData.prototype.shangCard = 0;

        /**
         * fanCardData xiaCard.
         * @member {number} xiaCard
         * @memberof Game.fanCardData
         * @instance
         */
        fanCardData.prototype.xiaCard = 0;

        /**
         * fanCardData jiTypeName.
         * @member {string} jiTypeName
         * @memberof Game.fanCardData
         * @instance
         */
        fanCardData.prototype.jiTypeName = "";

        /**
         * Creates a new fanCardData instance using the specified properties.
         * @function create
         * @memberof Game.fanCardData
         * @static
         * @param {Game.IfanCardData=} [properties] Properties to set
         * @returns {Game.fanCardData} fanCardData instance
         */
        fanCardData.create = function create(properties) {
            return new fanCardData(properties);
        };

        /**
         * Encodes the specified fanCardData message. Does not implicitly {@link Game.fanCardData.verify|verify} messages.
         * @function encode
         * @memberof Game.fanCardData
         * @static
         * @param {Game.IfanCardData} message fanCardData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        fanCardData.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.card);
            if (message.shangCard != null && message.hasOwnProperty("shangCard"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.shangCard);
            if (message.xiaCard != null && message.hasOwnProperty("xiaCard"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.xiaCard);
            if (message.jiTypeName != null && message.hasOwnProperty("jiTypeName"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.jiTypeName);
            return writer;
        };

        /**
         * Encodes the specified fanCardData message, length delimited. Does not implicitly {@link Game.fanCardData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.fanCardData
         * @static
         * @param {Game.IfanCardData} message fanCardData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        fanCardData.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a fanCardData message from the specified reader or buffer.
         * @function decode
         * @memberof Game.fanCardData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.fanCardData} fanCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        fanCardData.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.fanCardData();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.card = reader.int32();
                    break;
                case 2:
                    message.shangCard = reader.int32();
                    break;
                case 3:
                    message.xiaCard = reader.int32();
                    break;
                case 4:
                    message.jiTypeName = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a fanCardData message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.fanCardData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.fanCardData} fanCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        fanCardData.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a fanCardData message.
         * @function verify
         * @memberof Game.fanCardData
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        fanCardData.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            if (message.shangCard != null && message.hasOwnProperty("shangCard"))
                if (!$util.isInteger(message.shangCard))
                    return "shangCard: integer expected";
            if (message.xiaCard != null && message.hasOwnProperty("xiaCard"))
                if (!$util.isInteger(message.xiaCard))
                    return "xiaCard: integer expected";
            if (message.jiTypeName != null && message.hasOwnProperty("jiTypeName"))
                if (!$util.isString(message.jiTypeName))
                    return "jiTypeName: string expected";
            return null;
        };

        return fanCardData;
    })();

    Game.jiCardData = (function() {

        /**
         * Properties of a jiCardData.
         * @memberof Game
         * @interface IjiCardData
         * @property {Array.<number>|null} [cards] jiCardData cards
         * @property {string|null} [settleType] jiCardData settleType
         */

        /**
         * Constructs a new jiCardData.
         * @memberof Game
         * @classdesc Represents a jiCardData.
         * @implements IjiCardData
         * @constructor
         * @param {Game.IjiCardData=} [properties] Properties to set
         */
        function jiCardData(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * jiCardData cards.
         * @member {Array.<number>} cards
         * @memberof Game.jiCardData
         * @instance
         */
        jiCardData.prototype.cards = $util.emptyArray;

        /**
         * jiCardData settleType.
         * @member {string} settleType
         * @memberof Game.jiCardData
         * @instance
         */
        jiCardData.prototype.settleType = "";

        /**
         * Creates a new jiCardData instance using the specified properties.
         * @function create
         * @memberof Game.jiCardData
         * @static
         * @param {Game.IjiCardData=} [properties] Properties to set
         * @returns {Game.jiCardData} jiCardData instance
         */
        jiCardData.create = function create(properties) {
            return new jiCardData(properties);
        };

        /**
         * Encodes the specified jiCardData message. Does not implicitly {@link Game.jiCardData.verify|verify} messages.
         * @function encode
         * @memberof Game.jiCardData
         * @static
         * @param {Game.IjiCardData} message jiCardData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        jiCardData.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            if (message.settleType != null && message.hasOwnProperty("settleType"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.settleType);
            return writer;
        };

        /**
         * Encodes the specified jiCardData message, length delimited. Does not implicitly {@link Game.jiCardData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.jiCardData
         * @static
         * @param {Game.IjiCardData} message jiCardData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        jiCardData.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a jiCardData message from the specified reader or buffer.
         * @function decode
         * @memberof Game.jiCardData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.jiCardData} jiCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        jiCardData.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.jiCardData();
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
                case 4:
                    message.settleType = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a jiCardData message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.jiCardData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.jiCardData} jiCardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        jiCardData.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a jiCardData message.
         * @function verify
         * @memberof Game.jiCardData
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        jiCardData.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.settleType != null && message.hasOwnProperty("settleType"))
                if (!$util.isString(message.settleType))
                    return "settleType: string expected";
            return null;
        };

        return jiCardData;
    })();

    Game.ZhuoJi = (function() {

        /**
         * Properties of a ZhuoJi.
         * @memberof Game
         * @interface IZhuoJi
         * @property {Game.IfanCardData|null} [fanCardData] ZhuoJi fanCardData
         * @property {Array.<Game.IjiCardData>|null} [jiCardData] ZhuoJi jiCardData
         */

        /**
         * Constructs a new ZhuoJi.
         * @memberof Game
         * @classdesc Represents a ZhuoJi.
         * @implements IZhuoJi
         * @constructor
         * @param {Game.IZhuoJi=} [properties] Properties to set
         */
        function ZhuoJi(properties) {
            this.jiCardData = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ZhuoJi fanCardData.
         * @member {Game.IfanCardData|null|undefined} fanCardData
         * @memberof Game.ZhuoJi
         * @instance
         */
        ZhuoJi.prototype.fanCardData = null;

        /**
         * ZhuoJi jiCardData.
         * @member {Array.<Game.IjiCardData>} jiCardData
         * @memberof Game.ZhuoJi
         * @instance
         */
        ZhuoJi.prototype.jiCardData = $util.emptyArray;

        /**
         * Creates a new ZhuoJi instance using the specified properties.
         * @function create
         * @memberof Game.ZhuoJi
         * @static
         * @param {Game.IZhuoJi=} [properties] Properties to set
         * @returns {Game.ZhuoJi} ZhuoJi instance
         */
        ZhuoJi.create = function create(properties) {
            return new ZhuoJi(properties);
        };

        /**
         * Encodes the specified ZhuoJi message. Does not implicitly {@link Game.ZhuoJi.verify|verify} messages.
         * @function encode
         * @memberof Game.ZhuoJi
         * @static
         * @param {Game.IZhuoJi} message ZhuoJi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ZhuoJi.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.fanCardData != null && message.hasOwnProperty("fanCardData"))
                $root.Game.fanCardData.encode(message.fanCardData, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.jiCardData != null && message.jiCardData.length)
                for (var i = 0; i < message.jiCardData.length; ++i)
                    $root.Game.jiCardData.encode(message.jiCardData[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ZhuoJi message, length delimited. Does not implicitly {@link Game.ZhuoJi.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ZhuoJi
         * @static
         * @param {Game.IZhuoJi} message ZhuoJi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ZhuoJi.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ZhuoJi message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ZhuoJi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ZhuoJi} ZhuoJi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ZhuoJi.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ZhuoJi();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.fanCardData = $root.Game.fanCardData.decode(reader, reader.uint32());
                    break;
                case 2:
                    if (!(message.jiCardData && message.jiCardData.length))
                        message.jiCardData = [];
                    message.jiCardData.push($root.Game.jiCardData.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ZhuoJi message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ZhuoJi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ZhuoJi} ZhuoJi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ZhuoJi.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ZhuoJi message.
         * @function verify
         * @memberof Game.ZhuoJi
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ZhuoJi.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.fanCardData != null && message.hasOwnProperty("fanCardData")) {
                var error = $root.Game.fanCardData.verify(message.fanCardData);
                if (error)
                    return "fanCardData." + error;
            }
            if (message.jiCardData != null && message.hasOwnProperty("jiCardData")) {
                if (!Array.isArray(message.jiCardData))
                    return "jiCardData: array expected";
                for (var i = 0; i < message.jiCardData.length; ++i) {
                    var error = $root.Game.jiCardData.verify(message.jiCardData[i]);
                    if (error)
                        return "jiCardData." + error;
                }
            }
            return null;
        };

        return ZhuoJi;
    })();

    Game.LuaError = (function() {

        /**
         * Properties of a LuaError.
         * @memberof Game
         * @interface ILuaError
         * @property {number|null} [errCode] LuaError errCode
         * @property {string|null} [msg] LuaError msg
         */

        /**
         * Constructs a new LuaError.
         * @memberof Game
         * @classdesc Represents a LuaError.
         * @implements ILuaError
         * @constructor
         * @param {Game.ILuaError=} [properties] Properties to set
         */
        function LuaError(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * LuaError errCode.
         * @member {number} errCode
         * @memberof Game.LuaError
         * @instance
         */
        LuaError.prototype.errCode = 0;

        /**
         * LuaError msg.
         * @member {string} msg
         * @memberof Game.LuaError
         * @instance
         */
        LuaError.prototype.msg = "";

        /**
         * Creates a new LuaError instance using the specified properties.
         * @function create
         * @memberof Game.LuaError
         * @static
         * @param {Game.ILuaError=} [properties] Properties to set
         * @returns {Game.LuaError} LuaError instance
         */
        LuaError.create = function create(properties) {
            return new LuaError(properties);
        };

        /**
         * Encodes the specified LuaError message. Does not implicitly {@link Game.LuaError.verify|verify} messages.
         * @function encode
         * @memberof Game.LuaError
         * @static
         * @param {Game.ILuaError} message LuaError message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LuaError.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.errCode != null && message.hasOwnProperty("errCode"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.errCode);
            if (message.msg != null && message.hasOwnProperty("msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            return writer;
        };

        /**
         * Encodes the specified LuaError message, length delimited. Does not implicitly {@link Game.LuaError.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.LuaError
         * @static
         * @param {Game.ILuaError} message LuaError message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LuaError.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a LuaError message from the specified reader or buffer.
         * @function decode
         * @memberof Game.LuaError
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.LuaError} LuaError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LuaError.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.LuaError();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.errCode = reader.int32();
                    break;
                case 2:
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
         * Decodes a LuaError message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.LuaError
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.LuaError} LuaError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LuaError.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a LuaError message.
         * @function verify
         * @memberof Game.LuaError
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        LuaError.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.errCode != null && message.hasOwnProperty("errCode"))
                if (!$util.isInteger(message.errCode))
                    return "errCode: integer expected";
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            return null;
        };

        return LuaError;
    })();

    Game.Test = (function() {

        /**
         * Properties of a Test.
         * @memberof Game
         * @interface ITest
         * @property {number|null} [cmd] Test cmd
         */

        /**
         * Constructs a new Test.
         * @memberof Game
         * @classdesc Represents a Test.
         * @implements ITest
         * @constructor
         * @param {Game.ITest=} [properties] Properties to set
         */
        function Test(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Test cmd.
         * @member {number} cmd
         * @memberof Game.Test
         * @instance
         */
        Test.prototype.cmd = 0;

        /**
         * Creates a new Test instance using the specified properties.
         * @function create
         * @memberof Game.Test
         * @static
         * @param {Game.ITest=} [properties] Properties to set
         * @returns {Game.Test} Test instance
         */
        Test.create = function create(properties) {
            return new Test(properties);
        };

        /**
         * Encodes the specified Test message. Does not implicitly {@link Game.Test.verify|verify} messages.
         * @function encode
         * @memberof Game.Test
         * @static
         * @param {Game.ITest} message Test message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Test.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cmd != null && message.hasOwnProperty("cmd"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cmd);
            return writer;
        };

        /**
         * Encodes the specified Test message, length delimited. Does not implicitly {@link Game.Test.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.Test
         * @static
         * @param {Game.ITest} message Test message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Test.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Test message from the specified reader or buffer.
         * @function decode
         * @memberof Game.Test
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.Test} Test
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Test.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.Test();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.cmd = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Test message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.Test
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.Test} Test
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Test.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Test message.
         * @function verify
         * @memberof Game.Test
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Test.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cmd != null && message.hasOwnProperty("cmd"))
                if (!$util.isInteger(message.cmd))
                    return "cmd: integer expected";
            return null;
        };

        return Test;
    })();

    Game.FanInfo = (function() {

        /**
         * Properties of a FanInfo.
         * @memberof Game
         * @interface IFanInfo
         * @property {number|null} [type] FanInfo type
         * @property {string|null} [fan] FanInfo fan
         * @property {string|null} [fanName] FanInfo fanName
         * @property {string|null} [paixingId] FanInfo paixingId
         * @property {number|null} [isBigAnim] FanInfo isBigAnim
         * @property {number|null} [isTitle] FanInfo isTitle
         * @property {number|null} [time] FanInfo time
         * @property {number|null} [fanInt] FanInfo fanInt
         * @property {number|null} [paixingIdInt] FanInfo paixingIdInt
         */

        /**
         * Constructs a new FanInfo.
         * @memberof Game
         * @classdesc Represents a FanInfo.
         * @implements IFanInfo
         * @constructor
         * @param {Game.IFanInfo=} [properties] Properties to set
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
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.type = 0;

        /**
         * FanInfo fan.
         * @member {string} fan
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.fan = "";

        /**
         * FanInfo fanName.
         * @member {string} fanName
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.fanName = "";

        /**
         * FanInfo paixingId.
         * @member {string} paixingId
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.paixingId = "";

        /**
         * FanInfo isBigAnim.
         * @member {number} isBigAnim
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.isBigAnim = 0;

        /**
         * FanInfo isTitle.
         * @member {number} isTitle
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.isTitle = 0;

        /**
         * FanInfo time.
         * @member {number} time
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.time = 0;

        /**
         * FanInfo fanInt.
         * @member {number} fanInt
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.fanInt = 0;

        /**
         * FanInfo paixingIdInt.
         * @member {number} paixingIdInt
         * @memberof Game.FanInfo
         * @instance
         */
        FanInfo.prototype.paixingIdInt = 0;

        /**
         * Creates a new FanInfo instance using the specified properties.
         * @function create
         * @memberof Game.FanInfo
         * @static
         * @param {Game.IFanInfo=} [properties] Properties to set
         * @returns {Game.FanInfo} FanInfo instance
         */
        FanInfo.create = function create(properties) {
            return new FanInfo(properties);
        };

        /**
         * Encodes the specified FanInfo message. Does not implicitly {@link Game.FanInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.FanInfo
         * @static
         * @param {Game.IFanInfo} message FanInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.type != null && message.hasOwnProperty("type"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
            if (message.fan != null && message.hasOwnProperty("fan"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.fan);
            if (message.fanName != null && message.hasOwnProperty("fanName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.fanName);
            if (message.paixingId != null && message.hasOwnProperty("paixingId"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.paixingId);
            if (message.isBigAnim != null && message.hasOwnProperty("isBigAnim"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.isBigAnim);
            if (message.isTitle != null && message.hasOwnProperty("isTitle"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.isTitle);
            if (message.time != null && message.hasOwnProperty("time"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.time);
            if (message.fanInt != null && message.hasOwnProperty("fanInt"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.fanInt);
            if (message.paixingIdInt != null && message.hasOwnProperty("paixingIdInt"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.paixingIdInt);
            return writer;
        };

        /**
         * Encodes the specified FanInfo message, length delimited. Does not implicitly {@link Game.FanInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FanInfo
         * @static
         * @param {Game.IFanInfo} message FanInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FanInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FanInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FanInfo} FanInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FanInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.type = reader.int32();
                    break;
                case 2:
                    message.fan = reader.string();
                    break;
                case 3:
                    message.fanName = reader.string();
                    break;
                case 4:
                    message.paixingId = reader.string();
                    break;
                case 5:
                    message.isBigAnim = reader.int32();
                    break;
                case 6:
                    message.isTitle = reader.int32();
                    break;
                case 7:
                    message.time = reader.int32();
                    break;
                case 8:
                    message.fanInt = reader.int32();
                    break;
                case 9:
                    message.paixingIdInt = reader.int32();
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
         * @memberof Game.FanInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FanInfo} FanInfo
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
         * @memberof Game.FanInfo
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
                if (!$util.isString(message.fan))
                    return "fan: string expected";
            if (message.fanName != null && message.hasOwnProperty("fanName"))
                if (!$util.isString(message.fanName))
                    return "fanName: string expected";
            if (message.paixingId != null && message.hasOwnProperty("paixingId"))
                if (!$util.isString(message.paixingId))
                    return "paixingId: string expected";
            if (message.isBigAnim != null && message.hasOwnProperty("isBigAnim"))
                if (!$util.isInteger(message.isBigAnim))
                    return "isBigAnim: integer expected";
            if (message.isTitle != null && message.hasOwnProperty("isTitle"))
                if (!$util.isInteger(message.isTitle))
                    return "isTitle: integer expected";
            if (message.time != null && message.hasOwnProperty("time"))
                if (!$util.isInteger(message.time))
                    return "time: integer expected";
            if (message.fanInt != null && message.hasOwnProperty("fanInt"))
                if (!$util.isInteger(message.fanInt))
                    return "fanInt: integer expected";
            if (message.paixingIdInt != null && message.hasOwnProperty("paixingIdInt"))
                if (!$util.isInteger(message.paixingIdInt))
                    return "paixingIdInt: integer expected";
            return null;
        };

        return FanInfo;
    })();

    Game.StampInfo = (function() {

        /**
         * Properties of a StampInfo.
         * @memberof Game
         * @interface IStampInfo
         * @property {string|null} [stampName] StampInfo stampName
         * @property {boolean|null} [isStamp] StampInfo isStamp
         */

        /**
         * Constructs a new StampInfo.
         * @memberof Game
         * @classdesc Represents a StampInfo.
         * @implements IStampInfo
         * @constructor
         * @param {Game.IStampInfo=} [properties] Properties to set
         */
        function StampInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * StampInfo stampName.
         * @member {string} stampName
         * @memberof Game.StampInfo
         * @instance
         */
        StampInfo.prototype.stampName = "";

        /**
         * StampInfo isStamp.
         * @member {boolean} isStamp
         * @memberof Game.StampInfo
         * @instance
         */
        StampInfo.prototype.isStamp = false;

        /**
         * Creates a new StampInfo instance using the specified properties.
         * @function create
         * @memberof Game.StampInfo
         * @static
         * @param {Game.IStampInfo=} [properties] Properties to set
         * @returns {Game.StampInfo} StampInfo instance
         */
        StampInfo.create = function create(properties) {
            return new StampInfo(properties);
        };

        /**
         * Encodes the specified StampInfo message. Does not implicitly {@link Game.StampInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.StampInfo
         * @static
         * @param {Game.IStampInfo} message StampInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        StampInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.stampName != null && message.hasOwnProperty("stampName"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.stampName);
            if (message.isStamp != null && message.hasOwnProperty("isStamp"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.isStamp);
            return writer;
        };

        /**
         * Encodes the specified StampInfo message, length delimited. Does not implicitly {@link Game.StampInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.StampInfo
         * @static
         * @param {Game.IStampInfo} message StampInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        StampInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a StampInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.StampInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.StampInfo} StampInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        StampInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.StampInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.stampName = reader.string();
                    break;
                case 2:
                    message.isStamp = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a StampInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.StampInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.StampInfo} StampInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        StampInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a StampInfo message.
         * @function verify
         * @memberof Game.StampInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        StampInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.stampName != null && message.hasOwnProperty("stampName"))
                if (!$util.isString(message.stampName))
                    return "stampName: string expected";
            if (message.isStamp != null && message.hasOwnProperty("isStamp"))
                if (typeof message.isStamp !== "boolean")
                    return "isStamp: boolean expected";
            return null;
        };

        return StampInfo;
    })();

    Game.TotalInfo = (function() {

        /**
         * Properties of a TotalInfo.
         * @memberof Game
         * @interface ITotalInfo
         * @property {number|Long|null} [turnExp] TotalInfo turnExp
         * @property {number|Long|null} [winMoney] TotalInfo winMoney
         * @property {number|Long|null} [turnMoney] TotalInfo turnMoney
         * @property {number|null} [isBroked] TotalInfo isBroked
         * @property {number|null} [isLessWin] TotalInfo isLessWin
         * @property {number|null} [nMoney] TotalInfo nMoney
         * @property {string|null} [strUserInfo] TotalInfo strUserInfo
         * @property {number|Long|null} [totalFan] TotalInfo totalFan
         * @property {number|Long|null} [totalBei] TotalInfo totalBei
         * @property {number|null} [bWin] TotalInfo bWin
         * @property {number|Long|null} [userId] TotalInfo userId
         * @property {Array.<Game.IStampInfo>|null} [stampInfo] TotalInfo stampInfo
         * @property {string|null} [totalFanStr] TotalInfo totalFanStr
         * @property {number|null} [isYouJiao] TotalInfo isYouJiao
         */

        /**
         * Constructs a new TotalInfo.
         * @memberof Game
         * @classdesc Represents a TotalInfo.
         * @implements ITotalInfo
         * @constructor
         * @param {Game.ITotalInfo=} [properties] Properties to set
         */
        function TotalInfo(properties) {
            this.stampInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TotalInfo turnExp.
         * @member {number|Long} turnExp
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.turnExp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TotalInfo winMoney.
         * @member {number|Long} winMoney
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.winMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TotalInfo turnMoney.
         * @member {number|Long} turnMoney
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.turnMoney = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TotalInfo isBroked.
         * @member {number} isBroked
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.isBroked = 0;

        /**
         * TotalInfo isLessWin.
         * @member {number} isLessWin
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.isLessWin = 0;

        /**
         * TotalInfo nMoney.
         * @member {number} nMoney
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.nMoney = 0;

        /**
         * TotalInfo strUserInfo.
         * @member {string} strUserInfo
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.strUserInfo = "";

        /**
         * TotalInfo totalFan.
         * @member {number|Long} totalFan
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.totalFan = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TotalInfo totalBei.
         * @member {number|Long} totalBei
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.totalBei = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TotalInfo bWin.
         * @member {number} bWin
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.bWin = 0;

        /**
         * TotalInfo userId.
         * @member {number|Long} userId
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TotalInfo stampInfo.
         * @member {Array.<Game.IStampInfo>} stampInfo
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.stampInfo = $util.emptyArray;

        /**
         * TotalInfo totalFanStr.
         * @member {string} totalFanStr
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.totalFanStr = "";

        /**
         * TotalInfo isYouJiao.
         * @member {number} isYouJiao
         * @memberof Game.TotalInfo
         * @instance
         */
        TotalInfo.prototype.isYouJiao = 0;

        /**
         * Creates a new TotalInfo instance using the specified properties.
         * @function create
         * @memberof Game.TotalInfo
         * @static
         * @param {Game.ITotalInfo=} [properties] Properties to set
         * @returns {Game.TotalInfo} TotalInfo instance
         */
        TotalInfo.create = function create(properties) {
            return new TotalInfo(properties);
        };

        /**
         * Encodes the specified TotalInfo message. Does not implicitly {@link Game.TotalInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.TotalInfo
         * @static
         * @param {Game.ITotalInfo} message TotalInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TotalInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.turnExp != null && message.hasOwnProperty("turnExp"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.turnExp);
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.winMoney);
            if (message.turnMoney != null && message.hasOwnProperty("turnMoney"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.turnMoney);
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.isBroked);
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.isLessWin);
            if (message.nMoney != null && message.hasOwnProperty("nMoney"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.nMoney);
            if (message.strUserInfo != null && message.hasOwnProperty("strUserInfo"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.strUserInfo);
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.totalFan);
            if (message.totalBei != null && message.hasOwnProperty("totalBei"))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.totalBei);
            if (message.bWin != null && message.hasOwnProperty("bWin"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.bWin);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.userId);
            if (message.stampInfo != null && message.stampInfo.length)
                for (var i = 0; i < message.stampInfo.length; ++i)
                    $root.Game.StampInfo.encode(message.stampInfo[i], writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.totalFanStr != null && message.hasOwnProperty("totalFanStr"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.totalFanStr);
            if (message.isYouJiao != null && message.hasOwnProperty("isYouJiao"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.isYouJiao);
            return writer;
        };

        /**
         * Encodes the specified TotalInfo message, length delimited. Does not implicitly {@link Game.TotalInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.TotalInfo
         * @static
         * @param {Game.ITotalInfo} message TotalInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TotalInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TotalInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.TotalInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.TotalInfo} TotalInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TotalInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.TotalInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.turnExp = reader.int64();
                    break;
                case 2:
                    message.winMoney = reader.int64();
                    break;
                case 3:
                    message.turnMoney = reader.int64();
                    break;
                case 4:
                    message.isBroked = reader.int32();
                    break;
                case 5:
                    message.isLessWin = reader.int32();
                    break;
                case 6:
                    message.nMoney = reader.int32();
                    break;
                case 7:
                    message.strUserInfo = reader.string();
                    break;
                case 8:
                    message.totalFan = reader.int64();
                    break;
                case 9:
                    message.totalBei = reader.int64();
                    break;
                case 10:
                    message.bWin = reader.int32();
                    break;
                case 11:
                    message.userId = reader.int64();
                    break;
                case 12:
                    if (!(message.stampInfo && message.stampInfo.length))
                        message.stampInfo = [];
                    message.stampInfo.push($root.Game.StampInfo.decode(reader, reader.uint32()));
                    break;
                case 13:
                    message.totalFanStr = reader.string();
                    break;
                case 14:
                    message.isYouJiao = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TotalInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.TotalInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.TotalInfo} TotalInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TotalInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TotalInfo message.
         * @function verify
         * @memberof Game.TotalInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TotalInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.turnExp != null && message.hasOwnProperty("turnExp"))
                if (!$util.isInteger(message.turnExp) && !(message.turnExp && $util.isInteger(message.turnExp.low) && $util.isInteger(message.turnExp.high)))
                    return "turnExp: integer|Long expected";
            if (message.winMoney != null && message.hasOwnProperty("winMoney"))
                if (!$util.isInteger(message.winMoney) && !(message.winMoney && $util.isInteger(message.winMoney.low) && $util.isInteger(message.winMoney.high)))
                    return "winMoney: integer|Long expected";
            if (message.turnMoney != null && message.hasOwnProperty("turnMoney"))
                if (!$util.isInteger(message.turnMoney) && !(message.turnMoney && $util.isInteger(message.turnMoney.low) && $util.isInteger(message.turnMoney.high)))
                    return "turnMoney: integer|Long expected";
            if (message.isBroked != null && message.hasOwnProperty("isBroked"))
                if (!$util.isInteger(message.isBroked))
                    return "isBroked: integer expected";
            if (message.isLessWin != null && message.hasOwnProperty("isLessWin"))
                if (!$util.isInteger(message.isLessWin))
                    return "isLessWin: integer expected";
            if (message.nMoney != null && message.hasOwnProperty("nMoney"))
                if (!$util.isInteger(message.nMoney))
                    return "nMoney: integer expected";
            if (message.strUserInfo != null && message.hasOwnProperty("strUserInfo"))
                if (!$util.isString(message.strUserInfo))
                    return "strUserInfo: string expected";
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                if (!$util.isInteger(message.totalFan) && !(message.totalFan && $util.isInteger(message.totalFan.low) && $util.isInteger(message.totalFan.high)))
                    return "totalFan: integer|Long expected";
            if (message.totalBei != null && message.hasOwnProperty("totalBei"))
                if (!$util.isInteger(message.totalBei) && !(message.totalBei && $util.isInteger(message.totalBei.low) && $util.isInteger(message.totalBei.high)))
                    return "totalBei: integer|Long expected";
            if (message.bWin != null && message.hasOwnProperty("bWin"))
                if (!$util.isInteger(message.bWin))
                    return "bWin: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.stampInfo != null && message.hasOwnProperty("stampInfo")) {
                if (!Array.isArray(message.stampInfo))
                    return "stampInfo: array expected";
                for (var i = 0; i < message.stampInfo.length; ++i) {
                    var error = $root.Game.StampInfo.verify(message.stampInfo[i]);
                    if (error)
                        return "stampInfo." + error;
                }
            }
            if (message.totalFanStr != null && message.hasOwnProperty("totalFanStr"))
                if (!$util.isString(message.totalFanStr))
                    return "totalFanStr: string expected";
            if (message.isYouJiao != null && message.hasOwnProperty("isYouJiao"))
                if (!$util.isInteger(message.isYouJiao))
                    return "isYouJiao: integer expected";
            return null;
        };

        return TotalInfo;
    })();

    Game.SettleFanExtendInfo = (function() {

        /**
         * Properties of a SettleFanExtendInfo.
         * @memberof Game
         * @interface ISettleFanExtendInfo
         * @property {Array.<Game.IFanInfo>|null} [fanInfo] SettleFanExtendInfo fanInfo
         * @property {number|null} [totalFan] SettleFanExtendInfo totalFan
         * @property {number|null} [fengDingFan] SettleFanExtendInfo fengDingFan
         * @property {string|null} [totalFanStr] SettleFanExtendInfo totalFanStr
         */

        /**
         * Constructs a new SettleFanExtendInfo.
         * @memberof Game
         * @classdesc Represents a SettleFanExtendInfo.
         * @implements ISettleFanExtendInfo
         * @constructor
         * @param {Game.ISettleFanExtendInfo=} [properties] Properties to set
         */
        function SettleFanExtendInfo(properties) {
            this.fanInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleFanExtendInfo fanInfo.
         * @member {Array.<Game.IFanInfo>} fanInfo
         * @memberof Game.SettleFanExtendInfo
         * @instance
         */
        SettleFanExtendInfo.prototype.fanInfo = $util.emptyArray;

        /**
         * SettleFanExtendInfo totalFan.
         * @member {number} totalFan
         * @memberof Game.SettleFanExtendInfo
         * @instance
         */
        SettleFanExtendInfo.prototype.totalFan = 0;

        /**
         * SettleFanExtendInfo fengDingFan.
         * @member {number} fengDingFan
         * @memberof Game.SettleFanExtendInfo
         * @instance
         */
        SettleFanExtendInfo.prototype.fengDingFan = 0;

        /**
         * SettleFanExtendInfo totalFanStr.
         * @member {string} totalFanStr
         * @memberof Game.SettleFanExtendInfo
         * @instance
         */
        SettleFanExtendInfo.prototype.totalFanStr = "";

        /**
         * Creates a new SettleFanExtendInfo instance using the specified properties.
         * @function create
         * @memberof Game.SettleFanExtendInfo
         * @static
         * @param {Game.ISettleFanExtendInfo=} [properties] Properties to set
         * @returns {Game.SettleFanExtendInfo} SettleFanExtendInfo instance
         */
        SettleFanExtendInfo.create = function create(properties) {
            return new SettleFanExtendInfo(properties);
        };

        /**
         * Encodes the specified SettleFanExtendInfo message. Does not implicitly {@link Game.SettleFanExtendInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.SettleFanExtendInfo
         * @static
         * @param {Game.ISettleFanExtendInfo} message SettleFanExtendInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleFanExtendInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.fanInfo != null && message.fanInfo.length)
                for (var i = 0; i < message.fanInfo.length; ++i)
                    $root.Game.FanInfo.encode(message.fanInfo[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.totalFan);
            if (message.fengDingFan != null && message.hasOwnProperty("fengDingFan"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.fengDingFan);
            if (message.totalFanStr != null && message.hasOwnProperty("totalFanStr"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.totalFanStr);
            return writer;
        };

        /**
         * Encodes the specified SettleFanExtendInfo message, length delimited. Does not implicitly {@link Game.SettleFanExtendInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SettleFanExtendInfo
         * @static
         * @param {Game.ISettleFanExtendInfo} message SettleFanExtendInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleFanExtendInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleFanExtendInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SettleFanExtendInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SettleFanExtendInfo} SettleFanExtendInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleFanExtendInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SettleFanExtendInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.fanInfo && message.fanInfo.length))
                        message.fanInfo = [];
                    message.fanInfo.push($root.Game.FanInfo.decode(reader, reader.uint32()));
                    break;
                case 2:
                    message.totalFan = reader.int32();
                    break;
                case 3:
                    message.fengDingFan = reader.int32();
                    break;
                case 4:
                    message.totalFanStr = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleFanExtendInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SettleFanExtendInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SettleFanExtendInfo} SettleFanExtendInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleFanExtendInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleFanExtendInfo message.
         * @function verify
         * @memberof Game.SettleFanExtendInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleFanExtendInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.fanInfo != null && message.hasOwnProperty("fanInfo")) {
                if (!Array.isArray(message.fanInfo))
                    return "fanInfo: array expected";
                for (var i = 0; i < message.fanInfo.length; ++i) {
                    var error = $root.Game.FanInfo.verify(message.fanInfo[i]);
                    if (error)
                        return "fanInfo." + error;
                }
            }
            if (message.totalFan != null && message.hasOwnProperty("totalFan"))
                if (!$util.isInteger(message.totalFan))
                    return "totalFan: integer expected";
            if (message.fengDingFan != null && message.hasOwnProperty("fengDingFan"))
                if (!$util.isInteger(message.fengDingFan))
                    return "fengDingFan: integer expected";
            if (message.totalFanStr != null && message.hasOwnProperty("totalFanStr"))
                if (!$util.isString(message.totalFanStr))
                    return "totalFanStr: string expected";
            return null;
        };

        return SettleFanExtendInfo;
    })();

    Game.SettleMoneyItem = (function() {

        /**
         * Properties of a SettleMoneyItem.
         * @memberof Game
         * @interface ISettleMoneyItem
         * @property {string|null} [name] SettleMoneyItem name
         * @property {Array.<number|Long>|null} [p2pMoney] SettleMoneyItem p2pMoney
         * @property {Array.<Game.ISettleFanExtendInfo>|null} [fanExtendInfo] SettleMoneyItem fanExtendInfo
         * @property {number|null} [winSeatId] SettleMoneyItem winSeatId
         * @property {number|null} [paoSeatId] SettleMoneyItem paoSeatId
         * @property {number|null} [opcode] SettleMoneyItem opcode
         * @property {string|null} [extendInfo] SettleMoneyItem extendInfo
         * @property {number|null} [huCard] SettleMoneyItem huCard
         * @property {Array.<number>|null} [LessWinList] SettleMoneyItem LessWinList
         * @property {Array.<number>|null} [BrokedList] SettleMoneyItem BrokedList
         */

        /**
         * Constructs a new SettleMoneyItem.
         * @memberof Game
         * @classdesc Represents a SettleMoneyItem.
         * @implements ISettleMoneyItem
         * @constructor
         * @param {Game.ISettleMoneyItem=} [properties] Properties to set
         */
        function SettleMoneyItem(properties) {
            this.p2pMoney = [];
            this.fanExtendInfo = [];
            this.LessWinList = [];
            this.BrokedList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleMoneyItem name.
         * @member {string} name
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.name = "";

        /**
         * SettleMoneyItem p2pMoney.
         * @member {Array.<number|Long>} p2pMoney
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.p2pMoney = $util.emptyArray;

        /**
         * SettleMoneyItem fanExtendInfo.
         * @member {Array.<Game.ISettleFanExtendInfo>} fanExtendInfo
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.fanExtendInfo = $util.emptyArray;

        /**
         * SettleMoneyItem winSeatId.
         * @member {number} winSeatId
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.winSeatId = 0;

        /**
         * SettleMoneyItem paoSeatId.
         * @member {number} paoSeatId
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.paoSeatId = 0;

        /**
         * SettleMoneyItem opcode.
         * @member {number} opcode
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.opcode = 0;

        /**
         * SettleMoneyItem extendInfo.
         * @member {string} extendInfo
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.extendInfo = "";

        /**
         * SettleMoneyItem huCard.
         * @member {number} huCard
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.huCard = 0;

        /**
         * SettleMoneyItem LessWinList.
         * @member {Array.<number>} LessWinList
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.LessWinList = $util.emptyArray;

        /**
         * SettleMoneyItem BrokedList.
         * @member {Array.<number>} BrokedList
         * @memberof Game.SettleMoneyItem
         * @instance
         */
        SettleMoneyItem.prototype.BrokedList = $util.emptyArray;

        /**
         * Creates a new SettleMoneyItem instance using the specified properties.
         * @function create
         * @memberof Game.SettleMoneyItem
         * @static
         * @param {Game.ISettleMoneyItem=} [properties] Properties to set
         * @returns {Game.SettleMoneyItem} SettleMoneyItem instance
         */
        SettleMoneyItem.create = function create(properties) {
            return new SettleMoneyItem(properties);
        };

        /**
         * Encodes the specified SettleMoneyItem message. Does not implicitly {@link Game.SettleMoneyItem.verify|verify} messages.
         * @function encode
         * @memberof Game.SettleMoneyItem
         * @static
         * @param {Game.ISettleMoneyItem} message SettleMoneyItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleMoneyItem.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && message.hasOwnProperty("name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.p2pMoney != null && message.p2pMoney.length)
                for (var i = 0; i < message.p2pMoney.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int64(message.p2pMoney[i]);
            if (message.fanExtendInfo != null && message.fanExtendInfo.length)
                for (var i = 0; i < message.fanExtendInfo.length; ++i)
                    $root.Game.SettleFanExtendInfo.encode(message.fanExtendInfo[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.winSeatId != null && message.hasOwnProperty("winSeatId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.winSeatId);
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.paoSeatId);
            if (message.opcode != null && message.hasOwnProperty("opcode"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.opcode);
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.extendInfo);
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.huCard);
            if (message.LessWinList != null && message.LessWinList.length)
                for (var i = 0; i < message.LessWinList.length; ++i)
                    writer.uint32(/* id 9, wireType 0 =*/72).int32(message.LessWinList[i]);
            if (message.BrokedList != null && message.BrokedList.length)
                for (var i = 0; i < message.BrokedList.length; ++i)
                    writer.uint32(/* id 10, wireType 0 =*/80).int32(message.BrokedList[i]);
            return writer;
        };

        /**
         * Encodes the specified SettleMoneyItem message, length delimited. Does not implicitly {@link Game.SettleMoneyItem.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SettleMoneyItem
         * @static
         * @param {Game.ISettleMoneyItem} message SettleMoneyItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleMoneyItem.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleMoneyItem message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SettleMoneyItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SettleMoneyItem} SettleMoneyItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleMoneyItem.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SettleMoneyItem();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.name = reader.string();
                    break;
                case 2:
                    if (!(message.p2pMoney && message.p2pMoney.length))
                        message.p2pMoney = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.p2pMoney.push(reader.int64());
                    } else
                        message.p2pMoney.push(reader.int64());
                    break;
                case 3:
                    if (!(message.fanExtendInfo && message.fanExtendInfo.length))
                        message.fanExtendInfo = [];
                    message.fanExtendInfo.push($root.Game.SettleFanExtendInfo.decode(reader, reader.uint32()));
                    break;
                case 4:
                    message.winSeatId = reader.int32();
                    break;
                case 5:
                    message.paoSeatId = reader.int32();
                    break;
                case 6:
                    message.opcode = reader.int32();
                    break;
                case 7:
                    message.extendInfo = reader.string();
                    break;
                case 8:
                    message.huCard = reader.int32();
                    break;
                case 9:
                    if (!(message.LessWinList && message.LessWinList.length))
                        message.LessWinList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.LessWinList.push(reader.int32());
                    } else
                        message.LessWinList.push(reader.int32());
                    break;
                case 10:
                    if (!(message.BrokedList && message.BrokedList.length))
                        message.BrokedList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.BrokedList.push(reader.int32());
                    } else
                        message.BrokedList.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleMoneyItem message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SettleMoneyItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SettleMoneyItem} SettleMoneyItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleMoneyItem.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleMoneyItem message.
         * @function verify
         * @memberof Game.SettleMoneyItem
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleMoneyItem.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.p2pMoney != null && message.hasOwnProperty("p2pMoney")) {
                if (!Array.isArray(message.p2pMoney))
                    return "p2pMoney: array expected";
                for (var i = 0; i < message.p2pMoney.length; ++i)
                    if (!$util.isInteger(message.p2pMoney[i]) && !(message.p2pMoney[i] && $util.isInteger(message.p2pMoney[i].low) && $util.isInteger(message.p2pMoney[i].high)))
                        return "p2pMoney: integer|Long[] expected";
            }
            if (message.fanExtendInfo != null && message.hasOwnProperty("fanExtendInfo")) {
                if (!Array.isArray(message.fanExtendInfo))
                    return "fanExtendInfo: array expected";
                for (var i = 0; i < message.fanExtendInfo.length; ++i) {
                    var error = $root.Game.SettleFanExtendInfo.verify(message.fanExtendInfo[i]);
                    if (error)
                        return "fanExtendInfo." + error;
                }
            }
            if (message.winSeatId != null && message.hasOwnProperty("winSeatId"))
                if (!$util.isInteger(message.winSeatId))
                    return "winSeatId: integer expected";
            if (message.paoSeatId != null && message.hasOwnProperty("paoSeatId"))
                if (!$util.isInteger(message.paoSeatId))
                    return "paoSeatId: integer expected";
            if (message.opcode != null && message.hasOwnProperty("opcode"))
                if (!$util.isInteger(message.opcode))
                    return "opcode: integer expected";
            if (message.extendInfo != null && message.hasOwnProperty("extendInfo"))
                if (!$util.isString(message.extendInfo))
                    return "extendInfo: string expected";
            if (message.huCard != null && message.hasOwnProperty("huCard"))
                if (!$util.isInteger(message.huCard))
                    return "huCard: integer expected";
            if (message.LessWinList != null && message.hasOwnProperty("LessWinList")) {
                if (!Array.isArray(message.LessWinList))
                    return "LessWinList: array expected";
                for (var i = 0; i < message.LessWinList.length; ++i)
                    if (!$util.isInteger(message.LessWinList[i]))
                        return "LessWinList: integer[] expected";
            }
            if (message.BrokedList != null && message.hasOwnProperty("BrokedList")) {
                if (!Array.isArray(message.BrokedList))
                    return "BrokedList: array expected";
                for (var i = 0; i < message.BrokedList.length; ++i)
                    if (!$util.isInteger(message.BrokedList[i]))
                        return "BrokedList: integer[] expected";
            }
            return null;
        };

        return SettleMoneyItem;
    })();

    Game.SettleModel = (function() {

        /**
         * Properties of a SettleModel.
         * @memberof Game
         * @interface ISettleModel
         * @property {Array.<Game.ISettleMoneyItem>|null} [moneyItemList] SettleModel moneyItemList
         * @property {Array.<Game.ITotalInfo>|null} [totalInfo] SettleModel totalInfo
         */

        /**
         * Constructs a new SettleModel.
         * @memberof Game
         * @classdesc Represents a SettleModel.
         * @implements ISettleModel
         * @constructor
         * @param {Game.ISettleModel=} [properties] Properties to set
         */
        function SettleModel(properties) {
            this.moneyItemList = [];
            this.totalInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleModel moneyItemList.
         * @member {Array.<Game.ISettleMoneyItem>} moneyItemList
         * @memberof Game.SettleModel
         * @instance
         */
        SettleModel.prototype.moneyItemList = $util.emptyArray;

        /**
         * SettleModel totalInfo.
         * @member {Array.<Game.ITotalInfo>} totalInfo
         * @memberof Game.SettleModel
         * @instance
         */
        SettleModel.prototype.totalInfo = $util.emptyArray;

        /**
         * Creates a new SettleModel instance using the specified properties.
         * @function create
         * @memberof Game.SettleModel
         * @static
         * @param {Game.ISettleModel=} [properties] Properties to set
         * @returns {Game.SettleModel} SettleModel instance
         */
        SettleModel.create = function create(properties) {
            return new SettleModel(properties);
        };

        /**
         * Encodes the specified SettleModel message. Does not implicitly {@link Game.SettleModel.verify|verify} messages.
         * @function encode
         * @memberof Game.SettleModel
         * @static
         * @param {Game.ISettleModel} message SettleModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleModel.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.moneyItemList != null && message.moneyItemList.length)
                for (var i = 0; i < message.moneyItemList.length; ++i)
                    $root.Game.SettleMoneyItem.encode(message.moneyItemList[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.totalInfo != null && message.totalInfo.length)
                for (var i = 0; i < message.totalInfo.length; ++i)
                    $root.Game.TotalInfo.encode(message.totalInfo[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified SettleModel message, length delimited. Does not implicitly {@link Game.SettleModel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SettleModel
         * @static
         * @param {Game.ISettleModel} message SettleModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleModel.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleModel message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SettleModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SettleModel} SettleModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleModel.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SettleModel();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.moneyItemList && message.moneyItemList.length))
                        message.moneyItemList = [];
                    message.moneyItemList.push($root.Game.SettleMoneyItem.decode(reader, reader.uint32()));
                    break;
                case 2:
                    if (!(message.totalInfo && message.totalInfo.length))
                        message.totalInfo = [];
                    message.totalInfo.push($root.Game.TotalInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleModel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SettleModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SettleModel} SettleModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleModel.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleModel message.
         * @function verify
         * @memberof Game.SettleModel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleModel.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.moneyItemList != null && message.hasOwnProperty("moneyItemList")) {
                if (!Array.isArray(message.moneyItemList))
                    return "moneyItemList: array expected";
                for (var i = 0; i < message.moneyItemList.length; ++i) {
                    var error = $root.Game.SettleMoneyItem.verify(message.moneyItemList[i]);
                    if (error)
                        return "moneyItemList." + error;
                }
            }
            if (message.totalInfo != null && message.hasOwnProperty("totalInfo")) {
                if (!Array.isArray(message.totalInfo))
                    return "totalInfo: array expected";
                for (var i = 0; i < message.totalInfo.length; ++i) {
                    var error = $root.Game.TotalInfo.verify(message.totalInfo[i]);
                    if (error)
                        return "totalInfo." + error;
                }
            }
            return null;
        };

        return SettleModel;
    })();

    Game.SettleItem = (function() {

        /**
         * Properties of a SettleItem.
         * @memberof Game
         * @interface ISettleItem
         * @property {string|null} [settleType] SettleItem settleType
         * @property {Game.ISettleModel|null} [settleModel] SettleItem settleModel
         * @property {number|null} [isShowGameOver] SettleItem isShowGameOver
         * @property {boolean|null} [isBaoSanJia] SettleItem isBaoSanJia
         * @property {string|null} [jiesuanCustomData] SettleItem jiesuanCustomData
         */

        /**
         * Constructs a new SettleItem.
         * @memberof Game
         * @classdesc Represents a SettleItem.
         * @implements ISettleItem
         * @constructor
         * @param {Game.ISettleItem=} [properties] Properties to set
         */
        function SettleItem(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SettleItem settleType.
         * @member {string} settleType
         * @memberof Game.SettleItem
         * @instance
         */
        SettleItem.prototype.settleType = "";

        /**
         * SettleItem settleModel.
         * @member {Game.ISettleModel|null|undefined} settleModel
         * @memberof Game.SettleItem
         * @instance
         */
        SettleItem.prototype.settleModel = null;

        /**
         * SettleItem isShowGameOver.
         * @member {number} isShowGameOver
         * @memberof Game.SettleItem
         * @instance
         */
        SettleItem.prototype.isShowGameOver = 0;

        /**
         * SettleItem isBaoSanJia.
         * @member {boolean} isBaoSanJia
         * @memberof Game.SettleItem
         * @instance
         */
        SettleItem.prototype.isBaoSanJia = false;

        /**
         * SettleItem jiesuanCustomData.
         * @member {string} jiesuanCustomData
         * @memberof Game.SettleItem
         * @instance
         */
        SettleItem.prototype.jiesuanCustomData = "";

        /**
         * Creates a new SettleItem instance using the specified properties.
         * @function create
         * @memberof Game.SettleItem
         * @static
         * @param {Game.ISettleItem=} [properties] Properties to set
         * @returns {Game.SettleItem} SettleItem instance
         */
        SettleItem.create = function create(properties) {
            return new SettleItem(properties);
        };

        /**
         * Encodes the specified SettleItem message. Does not implicitly {@link Game.SettleItem.verify|verify} messages.
         * @function encode
         * @memberof Game.SettleItem
         * @static
         * @param {Game.ISettleItem} message SettleItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleItem.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.settleType != null && message.hasOwnProperty("settleType"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.settleType);
            if (message.settleModel != null && message.hasOwnProperty("settleModel"))
                $root.Game.SettleModel.encode(message.settleModel, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.isShowGameOver != null && message.hasOwnProperty("isShowGameOver"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.isShowGameOver);
            if (message.isBaoSanJia != null && message.hasOwnProperty("isBaoSanJia"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.isBaoSanJia);
            if (message.jiesuanCustomData != null && message.hasOwnProperty("jiesuanCustomData"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.jiesuanCustomData);
            return writer;
        };

        /**
         * Encodes the specified SettleItem message, length delimited. Does not implicitly {@link Game.SettleItem.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SettleItem
         * @static
         * @param {Game.ISettleItem} message SettleItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SettleItem.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SettleItem message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SettleItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SettleItem} SettleItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleItem.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SettleItem();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.settleType = reader.string();
                    break;
                case 2:
                    message.settleModel = $root.Game.SettleModel.decode(reader, reader.uint32());
                    break;
                case 3:
                    message.isShowGameOver = reader.int32();
                    break;
                case 4:
                    message.isBaoSanJia = reader.bool();
                    break;
                case 5:
                    message.jiesuanCustomData = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SettleItem message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SettleItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SettleItem} SettleItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SettleItem.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SettleItem message.
         * @function verify
         * @memberof Game.SettleItem
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SettleItem.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.settleType != null && message.hasOwnProperty("settleType"))
                if (!$util.isString(message.settleType))
                    return "settleType: string expected";
            if (message.settleModel != null && message.hasOwnProperty("settleModel")) {
                var error = $root.Game.SettleModel.verify(message.settleModel);
                if (error)
                    return "settleModel." + error;
            }
            if (message.isShowGameOver != null && message.hasOwnProperty("isShowGameOver"))
                if (!$util.isInteger(message.isShowGameOver))
                    return "isShowGameOver: integer expected";
            if (message.isBaoSanJia != null && message.hasOwnProperty("isBaoSanJia"))
                if (typeof message.isBaoSanJia !== "boolean")
                    return "isBaoSanJia: boolean expected";
            if (message.jiesuanCustomData != null && message.hasOwnProperty("jiesuanCustomData"))
                if (!$util.isString(message.jiesuanCustomData))
                    return "jiesuanCustomData: string expected";
            return null;
        };

        return SettleItem;
    })();

    Game.HandCards = (function() {

        /**
         * Properties of a HandCards.
         * @memberof Game
         * @interface IHandCards
         * @property {Array.<Game.IHandCard>|null} [handCards] HandCards handCards
         * @property {Array.<Common.IHuSeatInfo>|null} [huInfo] HandCards huInfo
         */

        /**
         * Constructs a new HandCards.
         * @memberof Game
         * @classdesc Represents a HandCards.
         * @implements IHandCards
         * @constructor
         * @param {Game.IHandCards=} [properties] Properties to set
         */
        function HandCards(properties) {
            this.handCards = [];
            this.huInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HandCards handCards.
         * @member {Array.<Game.IHandCard>} handCards
         * @memberof Game.HandCards
         * @instance
         */
        HandCards.prototype.handCards = $util.emptyArray;

        /**
         * HandCards huInfo.
         * @member {Array.<Common.IHuSeatInfo>} huInfo
         * @memberof Game.HandCards
         * @instance
         */
        HandCards.prototype.huInfo = $util.emptyArray;

        /**
         * Creates a new HandCards instance using the specified properties.
         * @function create
         * @memberof Game.HandCards
         * @static
         * @param {Game.IHandCards=} [properties] Properties to set
         * @returns {Game.HandCards} HandCards instance
         */
        HandCards.create = function create(properties) {
            return new HandCards(properties);
        };

        /**
         * Encodes the specified HandCards message. Does not implicitly {@link Game.HandCards.verify|verify} messages.
         * @function encode
         * @memberof Game.HandCards
         * @static
         * @param {Game.IHandCards} message HandCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandCards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.handCards != null && message.handCards.length)
                for (var i = 0; i < message.handCards.length; ++i)
                    $root.Game.HandCard.encode(message.handCards[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.huInfo != null && message.huInfo.length)
                for (var i = 0; i < message.huInfo.length; ++i)
                    $root.Common.HuSeatInfo.encode(message.huInfo[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified HandCards message, length delimited. Does not implicitly {@link Game.HandCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.HandCards
         * @static
         * @param {Game.IHandCards} message HandCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HandCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HandCards message from the specified reader or buffer.
         * @function decode
         * @memberof Game.HandCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.HandCards} HandCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HandCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.HandCards();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.handCards && message.handCards.length))
                        message.handCards = [];
                    message.handCards.push($root.Game.HandCard.decode(reader, reader.uint32()));
                    break;
                case 2:
                    if (!(message.huInfo && message.huInfo.length))
                        message.huInfo = [];
                    message.huInfo.push($root.Common.HuSeatInfo.decode(reader, reader.uint32()));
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
         * @memberof Game.HandCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.HandCards} HandCards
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
         * @memberof Game.HandCards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HandCards.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.handCards != null && message.hasOwnProperty("handCards")) {
                if (!Array.isArray(message.handCards))
                    return "handCards: array expected";
                for (var i = 0; i < message.handCards.length; ++i) {
                    var error = $root.Game.HandCard.verify(message.handCards[i]);
                    if (error)
                        return "handCards." + error;
                }
            }
            if (message.huInfo != null && message.hasOwnProperty("huInfo")) {
                if (!Array.isArray(message.huInfo))
                    return "huInfo: array expected";
                for (var i = 0; i < message.huInfo.length; ++i) {
                    var error = $root.Common.HuSeatInfo.verify(message.huInfo[i]);
                    if (error)
                        return "huInfo." + error;
                }
            }
            return null;
        };

        return HandCards;
    })();

    Game.ZhongJiangInfo = (function() {

        /**
         * Properties of a ZhongJiangInfo.
         * @memberof Game
         * @interface IZhongJiangInfo
         * @property {Array.<number|Long>|null} [cardList] ZhongJiangInfo cardList
         * @property {number|null} [seatId] ZhongJiangInfo seatId
         * @property {number|null} [jiangValue] ZhongJiangInfo jiangValue
         */

        /**
         * Constructs a new ZhongJiangInfo.
         * @memberof Game
         * @classdesc Represents a ZhongJiangInfo.
         * @implements IZhongJiangInfo
         * @constructor
         * @param {Game.IZhongJiangInfo=} [properties] Properties to set
         */
        function ZhongJiangInfo(properties) {
            this.cardList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ZhongJiangInfo cardList.
         * @member {Array.<number|Long>} cardList
         * @memberof Game.ZhongJiangInfo
         * @instance
         */
        ZhongJiangInfo.prototype.cardList = $util.emptyArray;

        /**
         * ZhongJiangInfo seatId.
         * @member {number} seatId
         * @memberof Game.ZhongJiangInfo
         * @instance
         */
        ZhongJiangInfo.prototype.seatId = 0;

        /**
         * ZhongJiangInfo jiangValue.
         * @member {number} jiangValue
         * @memberof Game.ZhongJiangInfo
         * @instance
         */
        ZhongJiangInfo.prototype.jiangValue = 0;

        /**
         * Creates a new ZhongJiangInfo instance using the specified properties.
         * @function create
         * @memberof Game.ZhongJiangInfo
         * @static
         * @param {Game.IZhongJiangInfo=} [properties] Properties to set
         * @returns {Game.ZhongJiangInfo} ZhongJiangInfo instance
         */
        ZhongJiangInfo.create = function create(properties) {
            return new ZhongJiangInfo(properties);
        };

        /**
         * Encodes the specified ZhongJiangInfo message. Does not implicitly {@link Game.ZhongJiangInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.ZhongJiangInfo
         * @static
         * @param {Game.IZhongJiangInfo} message ZhongJiangInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ZhongJiangInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cardList != null && message.cardList.length)
                for (var i = 0; i < message.cardList.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int64(message.cardList[i]);
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seatId);
            if (message.jiangValue != null && message.hasOwnProperty("jiangValue"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.jiangValue);
            return writer;
        };

        /**
         * Encodes the specified ZhongJiangInfo message, length delimited. Does not implicitly {@link Game.ZhongJiangInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ZhongJiangInfo
         * @static
         * @param {Game.IZhongJiangInfo} message ZhongJiangInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ZhongJiangInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ZhongJiangInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ZhongJiangInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ZhongJiangInfo} ZhongJiangInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ZhongJiangInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ZhongJiangInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.cardList && message.cardList.length))
                        message.cardList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.cardList.push(reader.int64());
                    } else
                        message.cardList.push(reader.int64());
                    break;
                case 2:
                    message.seatId = reader.int32();
                    break;
                case 3:
                    message.jiangValue = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ZhongJiangInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ZhongJiangInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ZhongJiangInfo} ZhongJiangInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ZhongJiangInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ZhongJiangInfo message.
         * @function verify
         * @memberof Game.ZhongJiangInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ZhongJiangInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cardList != null && message.hasOwnProperty("cardList")) {
                if (!Array.isArray(message.cardList))
                    return "cardList: array expected";
                for (var i = 0; i < message.cardList.length; ++i)
                    if (!$util.isInteger(message.cardList[i]) && !(message.cardList[i] && $util.isInteger(message.cardList[i].low) && $util.isInteger(message.cardList[i].high)))
                        return "cardList: integer|Long[] expected";
            }
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.jiangValue != null && message.hasOwnProperty("jiangValue"))
                if (!$util.isInteger(message.jiangValue))
                    return "jiangValue: integer expected";
            return null;
        };

        return ZhongJiangInfo;
    })();

    Game.ChouJiang = (function() {

        /**
         * Properties of a ChouJiang.
         * @memberof Game
         * @interface IChouJiang
         * @property {Array.<number|Long>|null} [tableCards] ChouJiang tableCards
         * @property {Array.<number|Long>|null} [doubleCards] ChouJiang doubleCards
         * @property {number|null} [jiangValue] ChouJiang jiangValue
         * @property {Array.<Game.IZhongJiangInfo>|null} [jiangInfo] ChouJiang jiangInfo
         */

        /**
         * Constructs a new ChouJiang.
         * @memberof Game
         * @classdesc Represents a ChouJiang.
         * @implements IChouJiang
         * @constructor
         * @param {Game.IChouJiang=} [properties] Properties to set
         */
        function ChouJiang(properties) {
            this.tableCards = [];
            this.doubleCards = [];
            this.jiangInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChouJiang tableCards.
         * @member {Array.<number|Long>} tableCards
         * @memberof Game.ChouJiang
         * @instance
         */
        ChouJiang.prototype.tableCards = $util.emptyArray;

        /**
         * ChouJiang doubleCards.
         * @member {Array.<number|Long>} doubleCards
         * @memberof Game.ChouJiang
         * @instance
         */
        ChouJiang.prototype.doubleCards = $util.emptyArray;

        /**
         * ChouJiang jiangValue.
         * @member {number} jiangValue
         * @memberof Game.ChouJiang
         * @instance
         */
        ChouJiang.prototype.jiangValue = 0;

        /**
         * ChouJiang jiangInfo.
         * @member {Array.<Game.IZhongJiangInfo>} jiangInfo
         * @memberof Game.ChouJiang
         * @instance
         */
        ChouJiang.prototype.jiangInfo = $util.emptyArray;

        /**
         * Creates a new ChouJiang instance using the specified properties.
         * @function create
         * @memberof Game.ChouJiang
         * @static
         * @param {Game.IChouJiang=} [properties] Properties to set
         * @returns {Game.ChouJiang} ChouJiang instance
         */
        ChouJiang.create = function create(properties) {
            return new ChouJiang(properties);
        };

        /**
         * Encodes the specified ChouJiang message. Does not implicitly {@link Game.ChouJiang.verify|verify} messages.
         * @function encode
         * @memberof Game.ChouJiang
         * @static
         * @param {Game.IChouJiang} message ChouJiang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChouJiang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.tableCards != null && message.tableCards.length)
                for (var i = 0; i < message.tableCards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int64(message.tableCards[i]);
            if (message.doubleCards != null && message.doubleCards.length)
                for (var i = 0; i < message.doubleCards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int64(message.doubleCards[i]);
            if (message.jiangValue != null && message.hasOwnProperty("jiangValue"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.jiangValue);
            if (message.jiangInfo != null && message.jiangInfo.length)
                for (var i = 0; i < message.jiangInfo.length; ++i)
                    $root.Game.ZhongJiangInfo.encode(message.jiangInfo[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ChouJiang message, length delimited. Does not implicitly {@link Game.ChouJiang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ChouJiang
         * @static
         * @param {Game.IChouJiang} message ChouJiang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChouJiang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChouJiang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ChouJiang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ChouJiang} ChouJiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChouJiang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ChouJiang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.tableCards && message.tableCards.length))
                        message.tableCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.tableCards.push(reader.int64());
                    } else
                        message.tableCards.push(reader.int64());
                    break;
                case 2:
                    if (!(message.doubleCards && message.doubleCards.length))
                        message.doubleCards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.doubleCards.push(reader.int64());
                    } else
                        message.doubleCards.push(reader.int64());
                    break;
                case 3:
                    message.jiangValue = reader.int32();
                    break;
                case 4:
                    if (!(message.jiangInfo && message.jiangInfo.length))
                        message.jiangInfo = [];
                    message.jiangInfo.push($root.Game.ZhongJiangInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChouJiang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ChouJiang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ChouJiang} ChouJiang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChouJiang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChouJiang message.
         * @function verify
         * @memberof Game.ChouJiang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChouJiang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.tableCards != null && message.hasOwnProperty("tableCards")) {
                if (!Array.isArray(message.tableCards))
                    return "tableCards: array expected";
                for (var i = 0; i < message.tableCards.length; ++i)
                    if (!$util.isInteger(message.tableCards[i]) && !(message.tableCards[i] && $util.isInteger(message.tableCards[i].low) && $util.isInteger(message.tableCards[i].high)))
                        return "tableCards: integer|Long[] expected";
            }
            if (message.doubleCards != null && message.hasOwnProperty("doubleCards")) {
                if (!Array.isArray(message.doubleCards))
                    return "doubleCards: array expected";
                for (var i = 0; i < message.doubleCards.length; ++i)
                    if (!$util.isInteger(message.doubleCards[i]) && !(message.doubleCards[i] && $util.isInteger(message.doubleCards[i].low) && $util.isInteger(message.doubleCards[i].high)))
                        return "doubleCards: integer|Long[] expected";
            }
            if (message.jiangValue != null && message.hasOwnProperty("jiangValue"))
                if (!$util.isInteger(message.jiangValue))
                    return "jiangValue: integer expected";
            if (message.jiangInfo != null && message.hasOwnProperty("jiangInfo")) {
                if (!Array.isArray(message.jiangInfo))
                    return "jiangInfo: array expected";
                for (var i = 0; i < message.jiangInfo.length; ++i) {
                    var error = $root.Game.ZhongJiangInfo.verify(message.jiangInfo[i]);
                    if (error)
                        return "jiangInfo." + error;
                }
            }
            return null;
        };

        return ChouJiang;
    })();

    Game.UserReconnect = (function() {

        /**
         * Properties of a UserReconnect.
         * @memberof Game
         * @interface IUserReconnect
         * @property {Common.IRoomInfo|null} [roomInfo] UserReconnect roomInfo
         * @property {Array.<Common.IPlayerInfo>|null} [players] UserReconnect players
         * @property {Array.<Game.ISettleItem>|null} [settleItems] UserReconnect settleItems
         * @property {string|null} [customJson] UserReconnect customJson
         * @property {Game.IOperation|null} [operation] UserReconnect operation
         * @property {number|null} [timePass] UserReconnect timePass
         */

        /**
         * Constructs a new UserReconnect.
         * @memberof Game
         * @classdesc Represents a UserReconnect.
         * @implements IUserReconnect
         * @constructor
         * @param {Game.IUserReconnect=} [properties] Properties to set
         */
        function UserReconnect(properties) {
            this.players = [];
            this.settleItems = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserReconnect roomInfo.
         * @member {Common.IRoomInfo|null|undefined} roomInfo
         * @memberof Game.UserReconnect
         * @instance
         */
        UserReconnect.prototype.roomInfo = null;

        /**
         * UserReconnect players.
         * @member {Array.<Common.IPlayerInfo>} players
         * @memberof Game.UserReconnect
         * @instance
         */
        UserReconnect.prototype.players = $util.emptyArray;

        /**
         * UserReconnect settleItems.
         * @member {Array.<Game.ISettleItem>} settleItems
         * @memberof Game.UserReconnect
         * @instance
         */
        UserReconnect.prototype.settleItems = $util.emptyArray;

        /**
         * UserReconnect customJson.
         * @member {string} customJson
         * @memberof Game.UserReconnect
         * @instance
         */
        UserReconnect.prototype.customJson = "";

        /**
         * UserReconnect operation.
         * @member {Game.IOperation|null|undefined} operation
         * @memberof Game.UserReconnect
         * @instance
         */
        UserReconnect.prototype.operation = null;

        /**
         * UserReconnect timePass.
         * @member {number} timePass
         * @memberof Game.UserReconnect
         * @instance
         */
        UserReconnect.prototype.timePass = 0;

        /**
         * Creates a new UserReconnect instance using the specified properties.
         * @function create
         * @memberof Game.UserReconnect
         * @static
         * @param {Game.IUserReconnect=} [properties] Properties to set
         * @returns {Game.UserReconnect} UserReconnect instance
         */
        UserReconnect.create = function create(properties) {
            return new UserReconnect(properties);
        };

        /**
         * Encodes the specified UserReconnect message. Does not implicitly {@link Game.UserReconnect.verify|verify} messages.
         * @function encode
         * @memberof Game.UserReconnect
         * @static
         * @param {Game.IUserReconnect} message UserReconnect message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserReconnect.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomInfo != null && message.hasOwnProperty("roomInfo"))
                $root.Common.RoomInfo.encode(message.roomInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.players != null && message.players.length)
                for (var i = 0; i < message.players.length; ++i)
                    $root.Common.PlayerInfo.encode(message.players[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.settleItems != null && message.settleItems.length)
                for (var i = 0; i < message.settleItems.length; ++i)
                    $root.Game.SettleItem.encode(message.settleItems[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.customJson != null && message.hasOwnProperty("customJson"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.customJson);
            if (message.operation != null && message.hasOwnProperty("operation"))
                $root.Game.Operation.encode(message.operation, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.timePass);
            return writer;
        };

        /**
         * Encodes the specified UserReconnect message, length delimited. Does not implicitly {@link Game.UserReconnect.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserReconnect
         * @static
         * @param {Game.IUserReconnect} message UserReconnect message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserReconnect.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserReconnect message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserReconnect
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserReconnect} UserReconnect
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserReconnect.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserReconnect();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomInfo = $root.Common.RoomInfo.decode(reader, reader.uint32());
                    break;
                case 2:
                    if (!(message.players && message.players.length))
                        message.players = [];
                    message.players.push($root.Common.PlayerInfo.decode(reader, reader.uint32()));
                    break;
                case 3:
                    if (!(message.settleItems && message.settleItems.length))
                        message.settleItems = [];
                    message.settleItems.push($root.Game.SettleItem.decode(reader, reader.uint32()));
                    break;
                case 4:
                    message.customJson = reader.string();
                    break;
                case 5:
                    message.operation = $root.Game.Operation.decode(reader, reader.uint32());
                    break;
                case 6:
                    message.timePass = reader.int32();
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
         * @memberof Game.UserReconnect
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserReconnect} UserReconnect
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
         * @memberof Game.UserReconnect
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserReconnect.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomInfo != null && message.hasOwnProperty("roomInfo")) {
                var error = $root.Common.RoomInfo.verify(message.roomInfo);
                if (error)
                    return "roomInfo." + error;
            }
            if (message.players != null && message.hasOwnProperty("players")) {
                if (!Array.isArray(message.players))
                    return "players: array expected";
                for (var i = 0; i < message.players.length; ++i) {
                    var error = $root.Common.PlayerInfo.verify(message.players[i]);
                    if (error)
                        return "players." + error;
                }
            }
            if (message.settleItems != null && message.hasOwnProperty("settleItems")) {
                if (!Array.isArray(message.settleItems))
                    return "settleItems: array expected";
                for (var i = 0; i < message.settleItems.length; ++i) {
                    var error = $root.Game.SettleItem.verify(message.settleItems[i]);
                    if (error)
                        return "settleItems." + error;
                }
            }
            if (message.customJson != null && message.hasOwnProperty("customJson"))
                if (!$util.isString(message.customJson))
                    return "customJson: string expected";
            if (message.operation != null && message.hasOwnProperty("operation")) {
                var error = $root.Game.Operation.verify(message.operation);
                if (error)
                    return "operation." + error;
            }
            if (message.timePass != null && message.hasOwnProperty("timePass"))
                if (!$util.isInteger(message.timePass))
                    return "timePass: integer expected";
            return null;
        };

        return UserReconnect;
    })();

    Game.UpdatePlayerMoney = (function() {

        /**
         * Properties of an UpdatePlayerMoney.
         * @memberof Game
         * @interface IUpdatePlayerMoney
         * @property {Array.<number|Long>|null} [moneys] UpdatePlayerMoney moneys
         */

        /**
         * Constructs a new UpdatePlayerMoney.
         * @memberof Game
         * @classdesc Represents an UpdatePlayerMoney.
         * @implements IUpdatePlayerMoney
         * @constructor
         * @param {Game.IUpdatePlayerMoney=} [properties] Properties to set
         */
        function UpdatePlayerMoney(properties) {
            this.moneys = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdatePlayerMoney moneys.
         * @member {Array.<number|Long>} moneys
         * @memberof Game.UpdatePlayerMoney
         * @instance
         */
        UpdatePlayerMoney.prototype.moneys = $util.emptyArray;

        /**
         * Creates a new UpdatePlayerMoney instance using the specified properties.
         * @function create
         * @memberof Game.UpdatePlayerMoney
         * @static
         * @param {Game.IUpdatePlayerMoney=} [properties] Properties to set
         * @returns {Game.UpdatePlayerMoney} UpdatePlayerMoney instance
         */
        UpdatePlayerMoney.create = function create(properties) {
            return new UpdatePlayerMoney(properties);
        };

        /**
         * Encodes the specified UpdatePlayerMoney message. Does not implicitly {@link Game.UpdatePlayerMoney.verify|verify} messages.
         * @function encode
         * @memberof Game.UpdatePlayerMoney
         * @static
         * @param {Game.IUpdatePlayerMoney} message UpdatePlayerMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdatePlayerMoney.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.moneys != null && message.moneys.length)
                for (var i = 0; i < message.moneys.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int64(message.moneys[i]);
            return writer;
        };

        /**
         * Encodes the specified UpdatePlayerMoney message, length delimited. Does not implicitly {@link Game.UpdatePlayerMoney.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UpdatePlayerMoney
         * @static
         * @param {Game.IUpdatePlayerMoney} message UpdatePlayerMoney message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdatePlayerMoney.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdatePlayerMoney message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UpdatePlayerMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UpdatePlayerMoney} UpdatePlayerMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdatePlayerMoney.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UpdatePlayerMoney();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.moneys && message.moneys.length))
                        message.moneys = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.moneys.push(reader.int64());
                    } else
                        message.moneys.push(reader.int64());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdatePlayerMoney message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UpdatePlayerMoney
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UpdatePlayerMoney} UpdatePlayerMoney
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdatePlayerMoney.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdatePlayerMoney message.
         * @function verify
         * @memberof Game.UpdatePlayerMoney
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdatePlayerMoney.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.moneys != null && message.hasOwnProperty("moneys")) {
                if (!Array.isArray(message.moneys))
                    return "moneys: array expected";
                for (var i = 0; i < message.moneys.length; ++i)
                    if (!$util.isInteger(message.moneys[i]) && !(message.moneys[i] && $util.isInteger(message.moneys[i].low) && $util.isInteger(message.moneys[i].high)))
                        return "moneys: integer|Long[] expected";
            }
            return null;
        };

        return UpdatePlayerMoney;
    })();

    Game.UpdateFanGangPai = (function() {

        /**
         * Properties of an UpdateFanGangPai.
         * @memberof Game
         * @interface IUpdateFanGangPai
         * @property {Array.<number>|null} [cards] UpdateFanGangPai cards
         * @property {number|null} [remainCardCount] UpdateFanGangPai remainCardCount
         * @property {number|null} [gangCount] UpdateFanGangPai gangCount
         */

        /**
         * Constructs a new UpdateFanGangPai.
         * @memberof Game
         * @classdesc Represents an UpdateFanGangPai.
         * @implements IUpdateFanGangPai
         * @constructor
         * @param {Game.IUpdateFanGangPai=} [properties] Properties to set
         */
        function UpdateFanGangPai(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateFanGangPai cards.
         * @member {Array.<number>} cards
         * @memberof Game.UpdateFanGangPai
         * @instance
         */
        UpdateFanGangPai.prototype.cards = $util.emptyArray;

        /**
         * UpdateFanGangPai remainCardCount.
         * @member {number} remainCardCount
         * @memberof Game.UpdateFanGangPai
         * @instance
         */
        UpdateFanGangPai.prototype.remainCardCount = 0;

        /**
         * UpdateFanGangPai gangCount.
         * @member {number} gangCount
         * @memberof Game.UpdateFanGangPai
         * @instance
         */
        UpdateFanGangPai.prototype.gangCount = 0;

        /**
         * Creates a new UpdateFanGangPai instance using the specified properties.
         * @function create
         * @memberof Game.UpdateFanGangPai
         * @static
         * @param {Game.IUpdateFanGangPai=} [properties] Properties to set
         * @returns {Game.UpdateFanGangPai} UpdateFanGangPai instance
         */
        UpdateFanGangPai.create = function create(properties) {
            return new UpdateFanGangPai(properties);
        };

        /**
         * Encodes the specified UpdateFanGangPai message. Does not implicitly {@link Game.UpdateFanGangPai.verify|verify} messages.
         * @function encode
         * @memberof Game.UpdateFanGangPai
         * @static
         * @param {Game.IUpdateFanGangPai} message UpdateFanGangPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateFanGangPai.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.remainCardCount);
            if (message.gangCount != null && message.hasOwnProperty("gangCount"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.gangCount);
            return writer;
        };

        /**
         * Encodes the specified UpdateFanGangPai message, length delimited. Does not implicitly {@link Game.UpdateFanGangPai.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UpdateFanGangPai
         * @static
         * @param {Game.IUpdateFanGangPai} message UpdateFanGangPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateFanGangPai.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateFanGangPai message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UpdateFanGangPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UpdateFanGangPai} UpdateFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateFanGangPai.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UpdateFanGangPai();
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
                    message.remainCardCount = reader.int32();
                    break;
                case 3:
                    message.gangCount = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateFanGangPai message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UpdateFanGangPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UpdateFanGangPai} UpdateFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateFanGangPai.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateFanGangPai message.
         * @function verify
         * @memberof Game.UpdateFanGangPai
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateFanGangPai.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                if (!$util.isInteger(message.remainCardCount))
                    return "remainCardCount: integer expected";
            if (message.gangCount != null && message.hasOwnProperty("gangCount"))
                if (!$util.isInteger(message.gangCount))
                    return "gangCount: integer expected";
            return null;
        };

        return UpdateFanGangPai;
    })();

    Game.SelectFanGangPai = (function() {

        /**
         * Properties of a SelectFanGangPai.
         * @memberof Game
         * @interface ISelectFanGangPai
         * @property {number|null} [card] SelectFanGangPai card
         */

        /**
         * Constructs a new SelectFanGangPai.
         * @memberof Game
         * @classdesc Represents a SelectFanGangPai.
         * @implements ISelectFanGangPai
         * @constructor
         * @param {Game.ISelectFanGangPai=} [properties] Properties to set
         */
        function SelectFanGangPai(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SelectFanGangPai card.
         * @member {number} card
         * @memberof Game.SelectFanGangPai
         * @instance
         */
        SelectFanGangPai.prototype.card = 0;

        /**
         * Creates a new SelectFanGangPai instance using the specified properties.
         * @function create
         * @memberof Game.SelectFanGangPai
         * @static
         * @param {Game.ISelectFanGangPai=} [properties] Properties to set
         * @returns {Game.SelectFanGangPai} SelectFanGangPai instance
         */
        SelectFanGangPai.create = function create(properties) {
            return new SelectFanGangPai(properties);
        };

        /**
         * Encodes the specified SelectFanGangPai message. Does not implicitly {@link Game.SelectFanGangPai.verify|verify} messages.
         * @function encode
         * @memberof Game.SelectFanGangPai
         * @static
         * @param {Game.ISelectFanGangPai} message SelectFanGangPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SelectFanGangPai.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.card != null && message.hasOwnProperty("card"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.card);
            return writer;
        };

        /**
         * Encodes the specified SelectFanGangPai message, length delimited. Does not implicitly {@link Game.SelectFanGangPai.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.SelectFanGangPai
         * @static
         * @param {Game.ISelectFanGangPai} message SelectFanGangPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SelectFanGangPai.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SelectFanGangPai message from the specified reader or buffer.
         * @function decode
         * @memberof Game.SelectFanGangPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.SelectFanGangPai} SelectFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SelectFanGangPai.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.SelectFanGangPai();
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
         * Decodes a SelectFanGangPai message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.SelectFanGangPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.SelectFanGangPai} SelectFanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SelectFanGangPai.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SelectFanGangPai message.
         * @function verify
         * @memberof Game.SelectFanGangPai
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SelectFanGangPai.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.card != null && message.hasOwnProperty("card"))
                if (!$util.isInteger(message.card))
                    return "card: integer expected";
            return null;
        };

        return SelectFanGangPai;
    })();

    Game.PaiXingTestRequest = (function() {

        /**
         * Properties of a PaiXingTestRequest.
         * @memberof Game
         * @interface IPaiXingTestRequest
         * @property {Array.<number>|null} [indexs] PaiXingTestRequest indexs
         * @property {number|null} [request] PaiXingTestRequest request
         */

        /**
         * Constructs a new PaiXingTestRequest.
         * @memberof Game
         * @classdesc Represents a PaiXingTestRequest.
         * @implements IPaiXingTestRequest
         * @constructor
         * @param {Game.IPaiXingTestRequest=} [properties] Properties to set
         */
        function PaiXingTestRequest(properties) {
            this.indexs = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PaiXingTestRequest indexs.
         * @member {Array.<number>} indexs
         * @memberof Game.PaiXingTestRequest
         * @instance
         */
        PaiXingTestRequest.prototype.indexs = $util.emptyArray;

        /**
         * PaiXingTestRequest request.
         * @member {number} request
         * @memberof Game.PaiXingTestRequest
         * @instance
         */
        PaiXingTestRequest.prototype.request = 0;

        /**
         * Creates a new PaiXingTestRequest instance using the specified properties.
         * @function create
         * @memberof Game.PaiXingTestRequest
         * @static
         * @param {Game.IPaiXingTestRequest=} [properties] Properties to set
         * @returns {Game.PaiXingTestRequest} PaiXingTestRequest instance
         */
        PaiXingTestRequest.create = function create(properties) {
            return new PaiXingTestRequest(properties);
        };

        /**
         * Encodes the specified PaiXingTestRequest message. Does not implicitly {@link Game.PaiXingTestRequest.verify|verify} messages.
         * @function encode
         * @memberof Game.PaiXingTestRequest
         * @static
         * @param {Game.IPaiXingTestRequest} message PaiXingTestRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaiXingTestRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.indexs != null && message.indexs.length)
                for (var i = 0; i < message.indexs.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.indexs[i]);
            if (message.request != null && message.hasOwnProperty("request"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.request);
            return writer;
        };

        /**
         * Encodes the specified PaiXingTestRequest message, length delimited. Does not implicitly {@link Game.PaiXingTestRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PaiXingTestRequest
         * @static
         * @param {Game.IPaiXingTestRequest} message PaiXingTestRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaiXingTestRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PaiXingTestRequest message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PaiXingTestRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PaiXingTestRequest} PaiXingTestRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaiXingTestRequest.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PaiXingTestRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.indexs && message.indexs.length))
                        message.indexs = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.indexs.push(reader.int32());
                    } else
                        message.indexs.push(reader.int32());
                    break;
                case 2:
                    message.request = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PaiXingTestRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.PaiXingTestRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PaiXingTestRequest} PaiXingTestRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaiXingTestRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PaiXingTestRequest message.
         * @function verify
         * @memberof Game.PaiXingTestRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PaiXingTestRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.indexs != null && message.hasOwnProperty("indexs")) {
                if (!Array.isArray(message.indexs))
                    return "indexs: array expected";
                for (var i = 0; i < message.indexs.length; ++i)
                    if (!$util.isInteger(message.indexs[i]))
                        return "indexs: integer[] expected";
            }
            if (message.request != null && message.hasOwnProperty("request"))
                if (!$util.isInteger(message.request))
                    return "request: integer expected";
            return null;
        };

        return PaiXingTestRequest;
    })();

    Game.PaiXingInfo = (function() {

        /**
         * Properties of a PaiXingInfo.
         * @memberof Game
         * @interface IPaiXingInfo
         * @property {number|Long|null} [id] PaiXingInfo id
         * @property {string|null} [displayName] PaiXingInfo displayName
         */

        /**
         * Constructs a new PaiXingInfo.
         * @memberof Game
         * @classdesc Represents a PaiXingInfo.
         * @implements IPaiXingInfo
         * @constructor
         * @param {Game.IPaiXingInfo=} [properties] Properties to set
         */
        function PaiXingInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PaiXingInfo id.
         * @member {number|Long} id
         * @memberof Game.PaiXingInfo
         * @instance
         */
        PaiXingInfo.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PaiXingInfo displayName.
         * @member {string} displayName
         * @memberof Game.PaiXingInfo
         * @instance
         */
        PaiXingInfo.prototype.displayName = "";

        /**
         * Creates a new PaiXingInfo instance using the specified properties.
         * @function create
         * @memberof Game.PaiXingInfo
         * @static
         * @param {Game.IPaiXingInfo=} [properties] Properties to set
         * @returns {Game.PaiXingInfo} PaiXingInfo instance
         */
        PaiXingInfo.create = function create(properties) {
            return new PaiXingInfo(properties);
        };

        /**
         * Encodes the specified PaiXingInfo message. Does not implicitly {@link Game.PaiXingInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.PaiXingInfo
         * @static
         * @param {Game.IPaiXingInfo} message PaiXingInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaiXingInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && message.hasOwnProperty("id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.displayName != null && message.hasOwnProperty("displayName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.displayName);
            return writer;
        };

        /**
         * Encodes the specified PaiXingInfo message, length delimited. Does not implicitly {@link Game.PaiXingInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PaiXingInfo
         * @static
         * @param {Game.IPaiXingInfo} message PaiXingInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaiXingInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PaiXingInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PaiXingInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PaiXingInfo} PaiXingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaiXingInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PaiXingInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.id = reader.int64();
                    break;
                case 2:
                    message.displayName = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PaiXingInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.PaiXingInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PaiXingInfo} PaiXingInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaiXingInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PaiXingInfo message.
         * @function verify
         * @memberof Game.PaiXingInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PaiXingInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.displayName != null && message.hasOwnProperty("displayName"))
                if (!$util.isString(message.displayName))
                    return "displayName: string expected";
            return null;
        };

        return PaiXingInfo;
    })();

    Game.PaiXingTestResult = (function() {

        /**
         * Properties of a PaiXingTestResult.
         * @memberof Game
         * @interface IPaiXingTestResult
         * @property {Array.<Game.IPaiXingInfo>|null} [paiXing] PaiXingTestResult paiXing
         * @property {number|null} [result] PaiXingTestResult result
         * @property {number|null} [paiXingIndex] PaiXingTestResult paiXingIndex
         */

        /**
         * Constructs a new PaiXingTestResult.
         * @memberof Game
         * @classdesc Represents a PaiXingTestResult.
         * @implements IPaiXingTestResult
         * @constructor
         * @param {Game.IPaiXingTestResult=} [properties] Properties to set
         */
        function PaiXingTestResult(properties) {
            this.paiXing = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PaiXingTestResult paiXing.
         * @member {Array.<Game.IPaiXingInfo>} paiXing
         * @memberof Game.PaiXingTestResult
         * @instance
         */
        PaiXingTestResult.prototype.paiXing = $util.emptyArray;

        /**
         * PaiXingTestResult result.
         * @member {number} result
         * @memberof Game.PaiXingTestResult
         * @instance
         */
        PaiXingTestResult.prototype.result = 0;

        /**
         * PaiXingTestResult paiXingIndex.
         * @member {number} paiXingIndex
         * @memberof Game.PaiXingTestResult
         * @instance
         */
        PaiXingTestResult.prototype.paiXingIndex = 0;

        /**
         * Creates a new PaiXingTestResult instance using the specified properties.
         * @function create
         * @memberof Game.PaiXingTestResult
         * @static
         * @param {Game.IPaiXingTestResult=} [properties] Properties to set
         * @returns {Game.PaiXingTestResult} PaiXingTestResult instance
         */
        PaiXingTestResult.create = function create(properties) {
            return new PaiXingTestResult(properties);
        };

        /**
         * Encodes the specified PaiXingTestResult message. Does not implicitly {@link Game.PaiXingTestResult.verify|verify} messages.
         * @function encode
         * @memberof Game.PaiXingTestResult
         * @static
         * @param {Game.IPaiXingTestResult} message PaiXingTestResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaiXingTestResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.paiXing != null && message.paiXing.length)
                for (var i = 0; i < message.paiXing.length; ++i)
                    $root.Game.PaiXingInfo.encode(message.paiXing[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.result != null && message.hasOwnProperty("result"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.result);
            if (message.paiXingIndex != null && message.hasOwnProperty("paiXingIndex"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.paiXingIndex);
            return writer;
        };

        /**
         * Encodes the specified PaiXingTestResult message, length delimited. Does not implicitly {@link Game.PaiXingTestResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PaiXingTestResult
         * @static
         * @param {Game.IPaiXingTestResult} message PaiXingTestResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PaiXingTestResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PaiXingTestResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PaiXingTestResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PaiXingTestResult} PaiXingTestResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaiXingTestResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PaiXingTestResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.paiXing && message.paiXing.length))
                        message.paiXing = [];
                    message.paiXing.push($root.Game.PaiXingInfo.decode(reader, reader.uint32()));
                    break;
                case 2:
                    message.result = reader.int32();
                    break;
                case 3:
                    message.paiXingIndex = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PaiXingTestResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.PaiXingTestResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PaiXingTestResult} PaiXingTestResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PaiXingTestResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PaiXingTestResult message.
         * @function verify
         * @memberof Game.PaiXingTestResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PaiXingTestResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.paiXing != null && message.hasOwnProperty("paiXing")) {
                if (!Array.isArray(message.paiXing))
                    return "paiXing: array expected";
                for (var i = 0; i < message.paiXing.length; ++i) {
                    var error = $root.Game.PaiXingInfo.verify(message.paiXing[i]);
                    if (error)
                        return "paiXing." + error;
                }
            }
            if (message.result != null && message.hasOwnProperty("result"))
                if (!$util.isInteger(message.result))
                    return "result: integer expected";
            if (message.paiXingIndex != null && message.hasOwnProperty("paiXingIndex"))
                if (!$util.isInteger(message.paiXingIndex))
                    return "paiXingIndex: integer expected";
            return null;
        };

        return PaiXingTestResult;
    })();

    Game.LastTimeHuangZhuang = (function() {

        /**
         * Properties of a LastTimeHuangZhuang.
         * @memberof Game
         * @interface ILastTimeHuangZhuang
         * @property {number|null} [isHuang] LastTimeHuangZhuang isHuang
         * @property {number|null} [huangNum] LastTimeHuangZhuang huangNum
         */

        /**
         * Constructs a new LastTimeHuangZhuang.
         * @memberof Game
         * @classdesc Represents a LastTimeHuangZhuang.
         * @implements ILastTimeHuangZhuang
         * @constructor
         * @param {Game.ILastTimeHuangZhuang=} [properties] Properties to set
         */
        function LastTimeHuangZhuang(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * LastTimeHuangZhuang isHuang.
         * @member {number} isHuang
         * @memberof Game.LastTimeHuangZhuang
         * @instance
         */
        LastTimeHuangZhuang.prototype.isHuang = 0;

        /**
         * LastTimeHuangZhuang huangNum.
         * @member {number} huangNum
         * @memberof Game.LastTimeHuangZhuang
         * @instance
         */
        LastTimeHuangZhuang.prototype.huangNum = 0;

        /**
         * Creates a new LastTimeHuangZhuang instance using the specified properties.
         * @function create
         * @memberof Game.LastTimeHuangZhuang
         * @static
         * @param {Game.ILastTimeHuangZhuang=} [properties] Properties to set
         * @returns {Game.LastTimeHuangZhuang} LastTimeHuangZhuang instance
         */
        LastTimeHuangZhuang.create = function create(properties) {
            return new LastTimeHuangZhuang(properties);
        };

        /**
         * Encodes the specified LastTimeHuangZhuang message. Does not implicitly {@link Game.LastTimeHuangZhuang.verify|verify} messages.
         * @function encode
         * @memberof Game.LastTimeHuangZhuang
         * @static
         * @param {Game.ILastTimeHuangZhuang} message LastTimeHuangZhuang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LastTimeHuangZhuang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.isHuang != null && message.hasOwnProperty("isHuang"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.isHuang);
            if (message.huangNum != null && message.hasOwnProperty("huangNum"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.huangNum);
            return writer;
        };

        /**
         * Encodes the specified LastTimeHuangZhuang message, length delimited. Does not implicitly {@link Game.LastTimeHuangZhuang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.LastTimeHuangZhuang
         * @static
         * @param {Game.ILastTimeHuangZhuang} message LastTimeHuangZhuang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LastTimeHuangZhuang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a LastTimeHuangZhuang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.LastTimeHuangZhuang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.LastTimeHuangZhuang} LastTimeHuangZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LastTimeHuangZhuang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.LastTimeHuangZhuang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.isHuang = reader.int32();
                    break;
                case 2:
                    message.huangNum = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a LastTimeHuangZhuang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.LastTimeHuangZhuang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.LastTimeHuangZhuang} LastTimeHuangZhuang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LastTimeHuangZhuang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a LastTimeHuangZhuang message.
         * @function verify
         * @memberof Game.LastTimeHuangZhuang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        LastTimeHuangZhuang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.isHuang != null && message.hasOwnProperty("isHuang"))
                if (!$util.isInteger(message.isHuang))
                    return "isHuang: integer expected";
            if (message.huangNum != null && message.hasOwnProperty("huangNum"))
                if (!$util.isInteger(message.huangNum))
                    return "huangNum: integer expected";
            return null;
        };

        return LastTimeHuangZhuang;
    })();

    Game.UpdateLeftCards = (function() {

        /**
         * Properties of an UpdateLeftCards.
         * @memberof Game
         * @interface IUpdateLeftCards
         * @property {number|null} [leftCards] UpdateLeftCards leftCards
         */

        /**
         * Constructs a new UpdateLeftCards.
         * @memberof Game
         * @classdesc Represents an UpdateLeftCards.
         * @implements IUpdateLeftCards
         * @constructor
         * @param {Game.IUpdateLeftCards=} [properties] Properties to set
         */
        function UpdateLeftCards(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateLeftCards leftCards.
         * @member {number} leftCards
         * @memberof Game.UpdateLeftCards
         * @instance
         */
        UpdateLeftCards.prototype.leftCards = 0;

        /**
         * Creates a new UpdateLeftCards instance using the specified properties.
         * @function create
         * @memberof Game.UpdateLeftCards
         * @static
         * @param {Game.IUpdateLeftCards=} [properties] Properties to set
         * @returns {Game.UpdateLeftCards} UpdateLeftCards instance
         */
        UpdateLeftCards.create = function create(properties) {
            return new UpdateLeftCards(properties);
        };

        /**
         * Encodes the specified UpdateLeftCards message. Does not implicitly {@link Game.UpdateLeftCards.verify|verify} messages.
         * @function encode
         * @memberof Game.UpdateLeftCards
         * @static
         * @param {Game.IUpdateLeftCards} message UpdateLeftCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateLeftCards.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.leftCards != null && message.hasOwnProperty("leftCards"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.leftCards);
            return writer;
        };

        /**
         * Encodes the specified UpdateLeftCards message, length delimited. Does not implicitly {@link Game.UpdateLeftCards.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UpdateLeftCards
         * @static
         * @param {Game.IUpdateLeftCards} message UpdateLeftCards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateLeftCards.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateLeftCards message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UpdateLeftCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UpdateLeftCards} UpdateLeftCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateLeftCards.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UpdateLeftCards();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.leftCards = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateLeftCards message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UpdateLeftCards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UpdateLeftCards} UpdateLeftCards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateLeftCards.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateLeftCards message.
         * @function verify
         * @memberof Game.UpdateLeftCards
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateLeftCards.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.leftCards != null && message.hasOwnProperty("leftCards"))
                if (!$util.isInteger(message.leftCards))
                    return "leftCards: integer expected";
            return null;
        };

        return UpdateLeftCards;
    })();

    Game.FanGangPai = (function() {

        /**
         * Properties of a FanGangPai.
         * @memberof Game
         * @interface IFanGangPai
         * @property {Array.<number>|null} [cards] FanGangPai cards
         */

        /**
         * Constructs a new FanGangPai.
         * @memberof Game
         * @classdesc Represents a FanGangPai.
         * @implements IFanGangPai
         * @constructor
         * @param {Game.IFanGangPai=} [properties] Properties to set
         */
        function FanGangPai(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FanGangPai cards.
         * @member {Array.<number>} cards
         * @memberof Game.FanGangPai
         * @instance
         */
        FanGangPai.prototype.cards = $util.emptyArray;

        /**
         * Creates a new FanGangPai instance using the specified properties.
         * @function create
         * @memberof Game.FanGangPai
         * @static
         * @param {Game.IFanGangPai=} [properties] Properties to set
         * @returns {Game.FanGangPai} FanGangPai instance
         */
        FanGangPai.create = function create(properties) {
            return new FanGangPai(properties);
        };

        /**
         * Encodes the specified FanGangPai message. Does not implicitly {@link Game.FanGangPai.verify|verify} messages.
         * @function encode
         * @memberof Game.FanGangPai
         * @static
         * @param {Game.IFanGangPai} message FanGangPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanGangPai.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified FanGangPai message, length delimited. Does not implicitly {@link Game.FanGangPai.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.FanGangPai
         * @static
         * @param {Game.IFanGangPai} message FanGangPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FanGangPai.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FanGangPai message from the specified reader or buffer.
         * @function decode
         * @memberof Game.FanGangPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.FanGangPai} FanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanGangPai.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.FanGangPai();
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
         * Decodes a FanGangPai message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.FanGangPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.FanGangPai} FanGangPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FanGangPai.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FanGangPai message.
         * @function verify
         * @memberof Game.FanGangPai
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FanGangPai.verify = function verify(message) {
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

        return FanGangPai;
    })();

    Game.XiaZhuResults = (function() {

        /**
         * Properties of a XiaZhuResults.
         * @memberof Game
         * @interface IXiaZhuResults
         * @property {Array.<number>|null} [options] XiaZhuResults options
         */

        /**
         * Constructs a new XiaZhuResults.
         * @memberof Game
         * @classdesc Represents a XiaZhuResults.
         * @implements IXiaZhuResults
         * @constructor
         * @param {Game.IXiaZhuResults=} [properties] Properties to set
         */
        function XiaZhuResults(properties) {
            this.options = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * XiaZhuResults options.
         * @member {Array.<number>} options
         * @memberof Game.XiaZhuResults
         * @instance
         */
        XiaZhuResults.prototype.options = $util.emptyArray;

        /**
         * Creates a new XiaZhuResults instance using the specified properties.
         * @function create
         * @memberof Game.XiaZhuResults
         * @static
         * @param {Game.IXiaZhuResults=} [properties] Properties to set
         * @returns {Game.XiaZhuResults} XiaZhuResults instance
         */
        XiaZhuResults.create = function create(properties) {
            return new XiaZhuResults(properties);
        };

        /**
         * Encodes the specified XiaZhuResults message. Does not implicitly {@link Game.XiaZhuResults.verify|verify} messages.
         * @function encode
         * @memberof Game.XiaZhuResults
         * @static
         * @param {Game.IXiaZhuResults} message XiaZhuResults message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        XiaZhuResults.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.options[i]);
            return writer;
        };

        /**
         * Encodes the specified XiaZhuResults message, length delimited. Does not implicitly {@link Game.XiaZhuResults.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.XiaZhuResults
         * @static
         * @param {Game.IXiaZhuResults} message XiaZhuResults message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        XiaZhuResults.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a XiaZhuResults message from the specified reader or buffer.
         * @function decode
         * @memberof Game.XiaZhuResults
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.XiaZhuResults} XiaZhuResults
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        XiaZhuResults.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.XiaZhuResults();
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
         * Decodes a XiaZhuResults message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.XiaZhuResults
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.XiaZhuResults} XiaZhuResults
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        XiaZhuResults.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a XiaZhuResults message.
         * @function verify
         * @memberof Game.XiaZhuResults
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        XiaZhuResults.verify = function verify(message) {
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

        return XiaZhuResults;
    })();

    Game.ChiSanKouResult = (function() {

        /**
         * Properties of a ChiSanKouResult.
         * @memberof Game
         * @interface IChiSanKouResult
         * @property {boolean|null} [isChiSanKou] ChiSanKouResult isChiSanKou
         * @property {number|null} [seat] ChiSanKouResult seat
         */

        /**
         * Constructs a new ChiSanKouResult.
         * @memberof Game
         * @classdesc Represents a ChiSanKouResult.
         * @implements IChiSanKouResult
         * @constructor
         * @param {Game.IChiSanKouResult=} [properties] Properties to set
         */
        function ChiSanKouResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChiSanKouResult isChiSanKou.
         * @member {boolean} isChiSanKou
         * @memberof Game.ChiSanKouResult
         * @instance
         */
        ChiSanKouResult.prototype.isChiSanKou = false;

        /**
         * ChiSanKouResult seat.
         * @member {number} seat
         * @memberof Game.ChiSanKouResult
         * @instance
         */
        ChiSanKouResult.prototype.seat = 0;

        /**
         * Creates a new ChiSanKouResult instance using the specified properties.
         * @function create
         * @memberof Game.ChiSanKouResult
         * @static
         * @param {Game.IChiSanKouResult=} [properties] Properties to set
         * @returns {Game.ChiSanKouResult} ChiSanKouResult instance
         */
        ChiSanKouResult.create = function create(properties) {
            return new ChiSanKouResult(properties);
        };

        /**
         * Encodes the specified ChiSanKouResult message. Does not implicitly {@link Game.ChiSanKouResult.verify|verify} messages.
         * @function encode
         * @memberof Game.ChiSanKouResult
         * @static
         * @param {Game.IChiSanKouResult} message ChiSanKouResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChiSanKouResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.isChiSanKou != null && message.hasOwnProperty("isChiSanKou"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.isChiSanKou);
            if (message.seat != null && message.hasOwnProperty("seat"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seat);
            return writer;
        };

        /**
         * Encodes the specified ChiSanKouResult message, length delimited. Does not implicitly {@link Game.ChiSanKouResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ChiSanKouResult
         * @static
         * @param {Game.IChiSanKouResult} message ChiSanKouResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChiSanKouResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChiSanKouResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ChiSanKouResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ChiSanKouResult} ChiSanKouResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChiSanKouResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ChiSanKouResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.isChiSanKou = reader.bool();
                    break;
                case 2:
                    message.seat = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChiSanKouResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ChiSanKouResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ChiSanKouResult} ChiSanKouResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChiSanKouResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChiSanKouResult message.
         * @function verify
         * @memberof Game.ChiSanKouResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChiSanKouResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.isChiSanKou != null && message.hasOwnProperty("isChiSanKou"))
                if (typeof message.isChiSanKou !== "boolean")
                    return "isChiSanKou: boolean expected";
            if (message.seat != null && message.hasOwnProperty("seat"))
                if (!$util.isInteger(message.seat))
                    return "seat: integer expected";
            return null;
        };

        return ChiSanKouResult;
    })();

    Game.ToWaitGiveup = (function() {

        /**
         * Properties of a ToWaitGiveup.
         * @memberof Game
         * @interface IToWaitGiveup
         * @property {Array.<number>|null} [seatIdList] ToWaitGiveup seatIdList
         */

        /**
         * Constructs a new ToWaitGiveup.
         * @memberof Game
         * @classdesc Represents a ToWaitGiveup.
         * @implements IToWaitGiveup
         * @constructor
         * @param {Game.IToWaitGiveup=} [properties] Properties to set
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
         * @memberof Game.ToWaitGiveup
         * @instance
         */
        ToWaitGiveup.prototype.seatIdList = $util.emptyArray;

        /**
         * Creates a new ToWaitGiveup instance using the specified properties.
         * @function create
         * @memberof Game.ToWaitGiveup
         * @static
         * @param {Game.IToWaitGiveup=} [properties] Properties to set
         * @returns {Game.ToWaitGiveup} ToWaitGiveup instance
         */
        ToWaitGiveup.create = function create(properties) {
            return new ToWaitGiveup(properties);
        };

        /**
         * Encodes the specified ToWaitGiveup message. Does not implicitly {@link Game.ToWaitGiveup.verify|verify} messages.
         * @function encode
         * @memberof Game.ToWaitGiveup
         * @static
         * @param {Game.IToWaitGiveup} message ToWaitGiveup message or plain object to encode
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
         * Encodes the specified ToWaitGiveup message, length delimited. Does not implicitly {@link Game.ToWaitGiveup.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ToWaitGiveup
         * @static
         * @param {Game.IToWaitGiveup} message ToWaitGiveup message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ToWaitGiveup.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ToWaitGiveup message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ToWaitGiveup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ToWaitGiveup} ToWaitGiveup
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ToWaitGiveup.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ToWaitGiveup();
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
         * @memberof Game.ToWaitGiveup
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ToWaitGiveup} ToWaitGiveup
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
         * @memberof Game.ToWaitGiveup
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

    Game.UserGiveUpOption = (function() {

        /**
         * Properties of a UserGiveUpOption.
         * @memberof Game
         * @interface IUserGiveUpOption
         * @property {number|null} [seatId] UserGiveUpOption seatId
         * @property {number|Long|null} [userId] UserGiveUpOption userId
         * @property {number|null} [isGiveUp] UserGiveUpOption isGiveUp
         */

        /**
         * Constructs a new UserGiveUpOption.
         * @memberof Game
         * @classdesc Represents a UserGiveUpOption.
         * @implements IUserGiveUpOption
         * @constructor
         * @param {Game.IUserGiveUpOption=} [properties] Properties to set
         */
        function UserGiveUpOption(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserGiveUpOption seatId.
         * @member {number} seatId
         * @memberof Game.UserGiveUpOption
         * @instance
         */
        UserGiveUpOption.prototype.seatId = 0;

        /**
         * UserGiveUpOption userId.
         * @member {number|Long} userId
         * @memberof Game.UserGiveUpOption
         * @instance
         */
        UserGiveUpOption.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserGiveUpOption isGiveUp.
         * @member {number} isGiveUp
         * @memberof Game.UserGiveUpOption
         * @instance
         */
        UserGiveUpOption.prototype.isGiveUp = 0;

        /**
         * Creates a new UserGiveUpOption instance using the specified properties.
         * @function create
         * @memberof Game.UserGiveUpOption
         * @static
         * @param {Game.IUserGiveUpOption=} [properties] Properties to set
         * @returns {Game.UserGiveUpOption} UserGiveUpOption instance
         */
        UserGiveUpOption.create = function create(properties) {
            return new UserGiveUpOption(properties);
        };

        /**
         * Encodes the specified UserGiveUpOption message. Does not implicitly {@link Game.UserGiveUpOption.verify|verify} messages.
         * @function encode
         * @memberof Game.UserGiveUpOption
         * @static
         * @param {Game.IUserGiveUpOption} message UserGiveUpOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserGiveUpOption.encode = function encode(message, writer) {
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
         * Encodes the specified UserGiveUpOption message, length delimited. Does not implicitly {@link Game.UserGiveUpOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserGiveUpOption
         * @static
         * @param {Game.IUserGiveUpOption} message UserGiveUpOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserGiveUpOption.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserGiveUpOption message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserGiveUpOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserGiveUpOption} UserGiveUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserGiveUpOption.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserGiveUpOption();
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
         * Decodes a UserGiveUpOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserGiveUpOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserGiveUpOption} UserGiveUpOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserGiveUpOption.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserGiveUpOption message.
         * @function verify
         * @memberof Game.UserGiveUpOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserGiveUpOption.verify = function verify(message) {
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

        return UserGiveUpOption;
    })();

    Game.MaiMaResult = (function() {

        /**
         * Properties of a MaiMaResult.
         * @memberof Game
         * @interface IMaiMaResult
         * @property {number|null} [zhuangSeatId] MaiMaResult zhuangSeatId
         * @property {Array.<Game.IHorseInfo>|null} [options] MaiMaResult options
         */

        /**
         * Constructs a new MaiMaResult.
         * @memberof Game
         * @classdesc Represents a MaiMaResult.
         * @implements IMaiMaResult
         * @constructor
         * @param {Game.IMaiMaResult=} [properties] Properties to set
         */
        function MaiMaResult(properties) {
            this.options = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MaiMaResult zhuangSeatId.
         * @member {number} zhuangSeatId
         * @memberof Game.MaiMaResult
         * @instance
         */
        MaiMaResult.prototype.zhuangSeatId = 0;

        /**
         * MaiMaResult options.
         * @member {Array.<Game.IHorseInfo>} options
         * @memberof Game.MaiMaResult
         * @instance
         */
        MaiMaResult.prototype.options = $util.emptyArray;

        /**
         * Creates a new MaiMaResult instance using the specified properties.
         * @function create
         * @memberof Game.MaiMaResult
         * @static
         * @param {Game.IMaiMaResult=} [properties] Properties to set
         * @returns {Game.MaiMaResult} MaiMaResult instance
         */
        MaiMaResult.create = function create(properties) {
            return new MaiMaResult(properties);
        };

        /**
         * Encodes the specified MaiMaResult message. Does not implicitly {@link Game.MaiMaResult.verify|verify} messages.
         * @function encode
         * @memberof Game.MaiMaResult
         * @static
         * @param {Game.IMaiMaResult} message MaiMaResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiMaResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.zhuangSeatId != null && message.hasOwnProperty("zhuangSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.zhuangSeatId);
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    $root.Game.HorseInfo.encode(message.options[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MaiMaResult message, length delimited. Does not implicitly {@link Game.MaiMaResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.MaiMaResult
         * @static
         * @param {Game.IMaiMaResult} message MaiMaResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiMaResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MaiMaResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.MaiMaResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.MaiMaResult} MaiMaResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiMaResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.MaiMaResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.zhuangSeatId = reader.int32();
                    break;
                case 2:
                    if (!(message.options && message.options.length))
                        message.options = [];
                    message.options.push($root.Game.HorseInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MaiMaResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.MaiMaResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.MaiMaResult} MaiMaResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiMaResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MaiMaResult message.
         * @function verify
         * @memberof Game.MaiMaResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MaiMaResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.zhuangSeatId != null && message.hasOwnProperty("zhuangSeatId"))
                if (!$util.isInteger(message.zhuangSeatId))
                    return "zhuangSeatId: integer expected";
            if (message.options != null && message.hasOwnProperty("options")) {
                if (!Array.isArray(message.options))
                    return "options: array expected";
                for (var i = 0; i < message.options.length; ++i) {
                    var error = $root.Game.HorseInfo.verify(message.options[i]);
                    if (error)
                        return "options." + error;
                }
            }
            return null;
        };

        return MaiMaResult;
    })();

    Game.HorseInfo = (function() {

        /**
         * Properties of a HorseInfo.
         * @memberof Game
         * @interface IHorseInfo
         * @property {number|null} [horseSeatId] HorseInfo horseSeatId
         * @property {number|null} [horseCard] HorseInfo horseCard
         */

        /**
         * Constructs a new HorseInfo.
         * @memberof Game
         * @classdesc Represents a HorseInfo.
         * @implements IHorseInfo
         * @constructor
         * @param {Game.IHorseInfo=} [properties] Properties to set
         */
        function HorseInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HorseInfo horseSeatId.
         * @member {number} horseSeatId
         * @memberof Game.HorseInfo
         * @instance
         */
        HorseInfo.prototype.horseSeatId = 0;

        /**
         * HorseInfo horseCard.
         * @member {number} horseCard
         * @memberof Game.HorseInfo
         * @instance
         */
        HorseInfo.prototype.horseCard = 0;

        /**
         * Creates a new HorseInfo instance using the specified properties.
         * @function create
         * @memberof Game.HorseInfo
         * @static
         * @param {Game.IHorseInfo=} [properties] Properties to set
         * @returns {Game.HorseInfo} HorseInfo instance
         */
        HorseInfo.create = function create(properties) {
            return new HorseInfo(properties);
        };

        /**
         * Encodes the specified HorseInfo message. Does not implicitly {@link Game.HorseInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.HorseInfo
         * @static
         * @param {Game.IHorseInfo} message HorseInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HorseInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.horseSeatId != null && message.hasOwnProperty("horseSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.horseSeatId);
            if (message.horseCard != null && message.hasOwnProperty("horseCard"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.horseCard);
            return writer;
        };

        /**
         * Encodes the specified HorseInfo message, length delimited. Does not implicitly {@link Game.HorseInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.HorseInfo
         * @static
         * @param {Game.IHorseInfo} message HorseInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HorseInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HorseInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.HorseInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.HorseInfo} HorseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HorseInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.HorseInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.horseSeatId = reader.int32();
                    break;
                case 2:
                    message.horseCard = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HorseInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.HorseInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.HorseInfo} HorseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HorseInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HorseInfo message.
         * @function verify
         * @memberof Game.HorseInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HorseInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.horseSeatId != null && message.hasOwnProperty("horseSeatId"))
                if (!$util.isInteger(message.horseSeatId))
                    return "horseSeatId: integer expected";
            if (message.horseCard != null && message.hasOwnProperty("horseCard"))
                if (!$util.isInteger(message.horseCard))
                    return "horseCard: integer expected";
            return null;
        };

        return HorseInfo;
    })();

    Game.MaiMaSettle = (function() {

        /**
         * Properties of a MaiMaSettle.
         * @memberof Game
         * @interface IMaiMaSettle
         * @property {Array.<number>|null} [options] MaiMaSettle options
         * @property {Array.<number>|null} [monenys] MaiMaSettle monenys
         */

        /**
         * Constructs a new MaiMaSettle.
         * @memberof Game
         * @classdesc Represents a MaiMaSettle.
         * @implements IMaiMaSettle
         * @constructor
         * @param {Game.IMaiMaSettle=} [properties] Properties to set
         */
        function MaiMaSettle(properties) {
            this.options = [];
            this.monenys = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MaiMaSettle options.
         * @member {Array.<number>} options
         * @memberof Game.MaiMaSettle
         * @instance
         */
        MaiMaSettle.prototype.options = $util.emptyArray;

        /**
         * MaiMaSettle monenys.
         * @member {Array.<number>} monenys
         * @memberof Game.MaiMaSettle
         * @instance
         */
        MaiMaSettle.prototype.monenys = $util.emptyArray;

        /**
         * Creates a new MaiMaSettle instance using the specified properties.
         * @function create
         * @memberof Game.MaiMaSettle
         * @static
         * @param {Game.IMaiMaSettle=} [properties] Properties to set
         * @returns {Game.MaiMaSettle} MaiMaSettle instance
         */
        MaiMaSettle.create = function create(properties) {
            return new MaiMaSettle(properties);
        };

        /**
         * Encodes the specified MaiMaSettle message. Does not implicitly {@link Game.MaiMaSettle.verify|verify} messages.
         * @function encode
         * @memberof Game.MaiMaSettle
         * @static
         * @param {Game.IMaiMaSettle} message MaiMaSettle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiMaSettle.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.options != null && message.options.length)
                for (var i = 0; i < message.options.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.options[i]);
            if (message.monenys != null && message.monenys.length)
                for (var i = 0; i < message.monenys.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.monenys[i]);
            return writer;
        };

        /**
         * Encodes the specified MaiMaSettle message, length delimited. Does not implicitly {@link Game.MaiMaSettle.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.MaiMaSettle
         * @static
         * @param {Game.IMaiMaSettle} message MaiMaSettle message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MaiMaSettle.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MaiMaSettle message from the specified reader or buffer.
         * @function decode
         * @memberof Game.MaiMaSettle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.MaiMaSettle} MaiMaSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiMaSettle.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.MaiMaSettle();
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
                    if (!(message.monenys && message.monenys.length))
                        message.monenys = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.monenys.push(reader.int32());
                    } else
                        message.monenys.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MaiMaSettle message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.MaiMaSettle
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.MaiMaSettle} MaiMaSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MaiMaSettle.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MaiMaSettle message.
         * @function verify
         * @memberof Game.MaiMaSettle
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MaiMaSettle.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.options != null && message.hasOwnProperty("options")) {
                if (!Array.isArray(message.options))
                    return "options: array expected";
                for (var i = 0; i < message.options.length; ++i)
                    if (!$util.isInteger(message.options[i]))
                        return "options: integer[] expected";
            }
            if (message.monenys != null && message.hasOwnProperty("monenys")) {
                if (!Array.isArray(message.monenys))
                    return "monenys: array expected";
                for (var i = 0; i < message.monenys.length; ++i)
                    if (!$util.isInteger(message.monenys[i]))
                        return "monenys: integer[] expected";
            }
            return null;
        };

        return MaiMaSettle;
    })();

    Game.DiTingStatus = (function() {

        /**
         * Properties of a DiTingStatus.
         * @memberof Game
         * @interface IDiTingStatus
         * @property {number|null} [status] DiTingStatus status
         */

        /**
         * Constructs a new DiTingStatus.
         * @memberof Game
         * @classdesc Represents a DiTingStatus.
         * @implements IDiTingStatus
         * @constructor
         * @param {Game.IDiTingStatus=} [properties] Properties to set
         */
        function DiTingStatus(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DiTingStatus status.
         * @member {number} status
         * @memberof Game.DiTingStatus
         * @instance
         */
        DiTingStatus.prototype.status = 0;

        /**
         * Creates a new DiTingStatus instance using the specified properties.
         * @function create
         * @memberof Game.DiTingStatus
         * @static
         * @param {Game.IDiTingStatus=} [properties] Properties to set
         * @returns {Game.DiTingStatus} DiTingStatus instance
         */
        DiTingStatus.create = function create(properties) {
            return new DiTingStatus(properties);
        };

        /**
         * Encodes the specified DiTingStatus message. Does not implicitly {@link Game.DiTingStatus.verify|verify} messages.
         * @function encode
         * @memberof Game.DiTingStatus
         * @static
         * @param {Game.IDiTingStatus} message DiTingStatus message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DiTingStatus.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.status);
            return writer;
        };

        /**
         * Encodes the specified DiTingStatus message, length delimited. Does not implicitly {@link Game.DiTingStatus.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DiTingStatus
         * @static
         * @param {Game.IDiTingStatus} message DiTingStatus message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DiTingStatus.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DiTingStatus message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DiTingStatus
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DiTingStatus} DiTingStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DiTingStatus.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DiTingStatus();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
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
         * Decodes a DiTingStatus message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.DiTingStatus
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DiTingStatus} DiTingStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DiTingStatus.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DiTingStatus message.
         * @function verify
         * @memberof Game.DiTingStatus
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DiTingStatus.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            return null;
        };

        return DiTingStatus;
    })();

    Game.UpdatePaoCard = (function() {

        /**
         * Properties of an UpdatePaoCard.
         * @memberof Game
         * @interface IUpdatePaoCard
         * @property {number|null} [langQiSeatId] UpdatePaoCard langQiSeatId
         * @property {Array.<number>|null} [paoCardTBytes] UpdatePaoCard paoCardTBytes
         * @property {Array.<number>|null} [newPaoCardTBytes] UpdatePaoCard newPaoCardTBytes
         */

        /**
         * Constructs a new UpdatePaoCard.
         * @memberof Game
         * @classdesc Represents an UpdatePaoCard.
         * @implements IUpdatePaoCard
         * @constructor
         * @param {Game.IUpdatePaoCard=} [properties] Properties to set
         */
        function UpdatePaoCard(properties) {
            this.paoCardTBytes = [];
            this.newPaoCardTBytes = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdatePaoCard langQiSeatId.
         * @member {number} langQiSeatId
         * @memberof Game.UpdatePaoCard
         * @instance
         */
        UpdatePaoCard.prototype.langQiSeatId = 0;

        /**
         * UpdatePaoCard paoCardTBytes.
         * @member {Array.<number>} paoCardTBytes
         * @memberof Game.UpdatePaoCard
         * @instance
         */
        UpdatePaoCard.prototype.paoCardTBytes = $util.emptyArray;

        /**
         * UpdatePaoCard newPaoCardTBytes.
         * @member {Array.<number>} newPaoCardTBytes
         * @memberof Game.UpdatePaoCard
         * @instance
         */
        UpdatePaoCard.prototype.newPaoCardTBytes = $util.emptyArray;

        /**
         * Creates a new UpdatePaoCard instance using the specified properties.
         * @function create
         * @memberof Game.UpdatePaoCard
         * @static
         * @param {Game.IUpdatePaoCard=} [properties] Properties to set
         * @returns {Game.UpdatePaoCard} UpdatePaoCard instance
         */
        UpdatePaoCard.create = function create(properties) {
            return new UpdatePaoCard(properties);
        };

        /**
         * Encodes the specified UpdatePaoCard message. Does not implicitly {@link Game.UpdatePaoCard.verify|verify} messages.
         * @function encode
         * @memberof Game.UpdatePaoCard
         * @static
         * @param {Game.IUpdatePaoCard} message UpdatePaoCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdatePaoCard.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.langQiSeatId != null && message.hasOwnProperty("langQiSeatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.langQiSeatId);
            if (message.paoCardTBytes != null && message.paoCardTBytes.length)
                for (var i = 0; i < message.paoCardTBytes.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.paoCardTBytes[i]);
            if (message.newPaoCardTBytes != null && message.newPaoCardTBytes.length)
                for (var i = 0; i < message.newPaoCardTBytes.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.newPaoCardTBytes[i]);
            return writer;
        };

        /**
         * Encodes the specified UpdatePaoCard message, length delimited. Does not implicitly {@link Game.UpdatePaoCard.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UpdatePaoCard
         * @static
         * @param {Game.IUpdatePaoCard} message UpdatePaoCard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdatePaoCard.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdatePaoCard message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UpdatePaoCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UpdatePaoCard} UpdatePaoCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdatePaoCard.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UpdatePaoCard();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.langQiSeatId = reader.int32();
                    break;
                case 2:
                    if (!(message.paoCardTBytes && message.paoCardTBytes.length))
                        message.paoCardTBytes = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.paoCardTBytes.push(reader.int32());
                    } else
                        message.paoCardTBytes.push(reader.int32());
                    break;
                case 3:
                    if (!(message.newPaoCardTBytes && message.newPaoCardTBytes.length))
                        message.newPaoCardTBytes = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.newPaoCardTBytes.push(reader.int32());
                    } else
                        message.newPaoCardTBytes.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdatePaoCard message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UpdatePaoCard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UpdatePaoCard} UpdatePaoCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdatePaoCard.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdatePaoCard message.
         * @function verify
         * @memberof Game.UpdatePaoCard
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdatePaoCard.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.langQiSeatId != null && message.hasOwnProperty("langQiSeatId"))
                if (!$util.isInteger(message.langQiSeatId))
                    return "langQiSeatId: integer expected";
            if (message.paoCardTBytes != null && message.hasOwnProperty("paoCardTBytes")) {
                if (!Array.isArray(message.paoCardTBytes))
                    return "paoCardTBytes: array expected";
                for (var i = 0; i < message.paoCardTBytes.length; ++i)
                    if (!$util.isInteger(message.paoCardTBytes[i]))
                        return "paoCardTBytes: integer[] expected";
            }
            if (message.newPaoCardTBytes != null && message.hasOwnProperty("newPaoCardTBytes")) {
                if (!Array.isArray(message.newPaoCardTBytes))
                    return "newPaoCardTBytes: array expected";
                for (var i = 0; i < message.newPaoCardTBytes.length; ++i)
                    if (!$util.isInteger(message.newPaoCardTBytes[i]))
                        return "newPaoCardTBytes: integer[] expected";
            }
            return null;
        };

        return UpdatePaoCard;
    })();

    Game.GuanSi = (function() {

        /**
         * Properties of a GuanSi.
         * @memberof Game
         * @interface IGuanSi
         * @property {number|null} [seatId] GuanSi seatId
         */

        /**
         * Constructs a new GuanSi.
         * @memberof Game
         * @classdesc Represents a GuanSi.
         * @implements IGuanSi
         * @constructor
         * @param {Game.IGuanSi=} [properties] Properties to set
         */
        function GuanSi(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GuanSi seatId.
         * @member {number} seatId
         * @memberof Game.GuanSi
         * @instance
         */
        GuanSi.prototype.seatId = 0;

        /**
         * Creates a new GuanSi instance using the specified properties.
         * @function create
         * @memberof Game.GuanSi
         * @static
         * @param {Game.IGuanSi=} [properties] Properties to set
         * @returns {Game.GuanSi} GuanSi instance
         */
        GuanSi.create = function create(properties) {
            return new GuanSi(properties);
        };

        /**
         * Encodes the specified GuanSi message. Does not implicitly {@link Game.GuanSi.verify|verify} messages.
         * @function encode
         * @memberof Game.GuanSi
         * @static
         * @param {Game.IGuanSi} message GuanSi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GuanSi.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            return writer;
        };

        /**
         * Encodes the specified GuanSi message, length delimited. Does not implicitly {@link Game.GuanSi.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.GuanSi
         * @static
         * @param {Game.IGuanSi} message GuanSi message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GuanSi.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GuanSi message from the specified reader or buffer.
         * @function decode
         * @memberof Game.GuanSi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.GuanSi} GuanSi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GuanSi.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.GuanSi();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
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
         * Decodes a GuanSi message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.GuanSi
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.GuanSi} GuanSi
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GuanSi.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GuanSi message.
         * @function verify
         * @memberof Game.GuanSi
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GuanSi.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            return null;
        };

        return GuanSi;
    })();

    Game.JiQiangResult = (function() {

        /**
         * Properties of a JiQiangResult.
         * @memberof Game
         * @interface IJiQiangResult
         * @property {Array.<number>|null} [cardList] JiQiangResult cardList
         */

        /**
         * Constructs a new JiQiangResult.
         * @memberof Game
         * @classdesc Represents a JiQiangResult.
         * @implements IJiQiangResult
         * @constructor
         * @param {Game.IJiQiangResult=} [properties] Properties to set
         */
        function JiQiangResult(properties) {
            this.cardList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * JiQiangResult cardList.
         * @member {Array.<number>} cardList
         * @memberof Game.JiQiangResult
         * @instance
         */
        JiQiangResult.prototype.cardList = $util.emptyArray;

        /**
         * Creates a new JiQiangResult instance using the specified properties.
         * @function create
         * @memberof Game.JiQiangResult
         * @static
         * @param {Game.IJiQiangResult=} [properties] Properties to set
         * @returns {Game.JiQiangResult} JiQiangResult instance
         */
        JiQiangResult.create = function create(properties) {
            return new JiQiangResult(properties);
        };

        /**
         * Encodes the specified JiQiangResult message. Does not implicitly {@link Game.JiQiangResult.verify|verify} messages.
         * @function encode
         * @memberof Game.JiQiangResult
         * @static
         * @param {Game.IJiQiangResult} message JiQiangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JiQiangResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.cardList != null && message.cardList.length)
                for (var i = 0; i < message.cardList.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.cardList[i]);
            return writer;
        };

        /**
         * Encodes the specified JiQiangResult message, length delimited. Does not implicitly {@link Game.JiQiangResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.JiQiangResult
         * @static
         * @param {Game.IJiQiangResult} message JiQiangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JiQiangResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a JiQiangResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.JiQiangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.JiQiangResult} JiQiangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JiQiangResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.JiQiangResult();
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
         * Decodes a JiQiangResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.JiQiangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.JiQiangResult} JiQiangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JiQiangResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a JiQiangResult message.
         * @function verify
         * @memberof Game.JiQiangResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        JiQiangResult.verify = function verify(message) {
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

        return JiQiangResult;
    })();

    Game.DouDiZhu = (function() {

        /**
         * Properties of a DouDiZhu.
         * @memberof Game
         * @interface IDouDiZhu
         * @property {number|null} [seatId] DouDiZhu seatId
         */

        /**
         * Constructs a new DouDiZhu.
         * @memberof Game
         * @classdesc Represents a DouDiZhu.
         * @implements IDouDiZhu
         * @constructor
         * @param {Game.IDouDiZhu=} [properties] Properties to set
         */
        function DouDiZhu(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DouDiZhu seatId.
         * @member {number} seatId
         * @memberof Game.DouDiZhu
         * @instance
         */
        DouDiZhu.prototype.seatId = 0;

        /**
         * Creates a new DouDiZhu instance using the specified properties.
         * @function create
         * @memberof Game.DouDiZhu
         * @static
         * @param {Game.IDouDiZhu=} [properties] Properties to set
         * @returns {Game.DouDiZhu} DouDiZhu instance
         */
        DouDiZhu.create = function create(properties) {
            return new DouDiZhu(properties);
        };

        /**
         * Encodes the specified DouDiZhu message. Does not implicitly {@link Game.DouDiZhu.verify|verify} messages.
         * @function encode
         * @memberof Game.DouDiZhu
         * @static
         * @param {Game.IDouDiZhu} message DouDiZhu message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DouDiZhu.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            return writer;
        };

        /**
         * Encodes the specified DouDiZhu message, length delimited. Does not implicitly {@link Game.DouDiZhu.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DouDiZhu
         * @static
         * @param {Game.IDouDiZhu} message DouDiZhu message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DouDiZhu.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DouDiZhu message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DouDiZhu
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DouDiZhu} DouDiZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DouDiZhu.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DouDiZhu();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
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
         * Decodes a DouDiZhu message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.DouDiZhu
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DouDiZhu} DouDiZhu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DouDiZhu.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DouDiZhu message.
         * @function verify
         * @memberof Game.DouDiZhu
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DouDiZhu.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            return null;
        };

        return DouDiZhu;
    })();

    Game.HuanSanZhang = (function() {

        /**
         * Properties of a HuanSanZhang.
         * @memberof Game
         * @interface IHuanSanZhang
         * @property {number|null} [seatId] HuanSanZhang seatId
         * @property {Array.<number>|null} [cards] HuanSanZhang cards
         */

        /**
         * Constructs a new HuanSanZhang.
         * @memberof Game
         * @classdesc Represents a HuanSanZhang.
         * @implements IHuanSanZhang
         * @constructor
         * @param {Game.IHuanSanZhang=} [properties] Properties to set
         */
        function HuanSanZhang(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuanSanZhang seatId.
         * @member {number} seatId
         * @memberof Game.HuanSanZhang
         * @instance
         */
        HuanSanZhang.prototype.seatId = 0;

        /**
         * HuanSanZhang cards.
         * @member {Array.<number>} cards
         * @memberof Game.HuanSanZhang
         * @instance
         */
        HuanSanZhang.prototype.cards = $util.emptyArray;

        /**
         * Creates a new HuanSanZhang instance using the specified properties.
         * @function create
         * @memberof Game.HuanSanZhang
         * @static
         * @param {Game.IHuanSanZhang=} [properties] Properties to set
         * @returns {Game.HuanSanZhang} HuanSanZhang instance
         */
        HuanSanZhang.create = function create(properties) {
            return new HuanSanZhang(properties);
        };

        /**
         * Encodes the specified HuanSanZhang message. Does not implicitly {@link Game.HuanSanZhang.verify|verify} messages.
         * @function encode
         * @memberof Game.HuanSanZhang
         * @static
         * @param {Game.IHuanSanZhang} message HuanSanZhang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.cards[i]);
            return writer;
        };

        /**
         * Encodes the specified HuanSanZhang message, length delimited. Does not implicitly {@link Game.HuanSanZhang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.HuanSanZhang
         * @static
         * @param {Game.IHuanSanZhang} message HuanSanZhang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuanSanZhang message from the specified reader or buffer.
         * @function decode
         * @memberof Game.HuanSanZhang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.HuanSanZhang} HuanSanZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.HuanSanZhang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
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
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuanSanZhang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.HuanSanZhang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.HuanSanZhang} HuanSanZhang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuanSanZhang message.
         * @function verify
         * @memberof Game.HuanSanZhang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuanSanZhang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            return null;
        };

        return HuanSanZhang;
    })();

    Game.BaoHuInfo = (function() {

        /**
         * Properties of a BaoHuInfo.
         * @memberof Game
         * @interface IBaoHuInfo
         * @property {Array.<number>|null} [baoHuInfo] BaoHuInfo baoHuInfo
         */

        /**
         * Constructs a new BaoHuInfo.
         * @memberof Game
         * @classdesc Represents a BaoHuInfo.
         * @implements IBaoHuInfo
         * @constructor
         * @param {Game.IBaoHuInfo=} [properties] Properties to set
         */
        function BaoHuInfo(properties) {
            this.baoHuInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BaoHuInfo baoHuInfo.
         * @member {Array.<number>} baoHuInfo
         * @memberof Game.BaoHuInfo
         * @instance
         */
        BaoHuInfo.prototype.baoHuInfo = $util.emptyArray;

        /**
         * Creates a new BaoHuInfo instance using the specified properties.
         * @function create
         * @memberof Game.BaoHuInfo
         * @static
         * @param {Game.IBaoHuInfo=} [properties] Properties to set
         * @returns {Game.BaoHuInfo} BaoHuInfo instance
         */
        BaoHuInfo.create = function create(properties) {
            return new BaoHuInfo(properties);
        };

        /**
         * Encodes the specified BaoHuInfo message. Does not implicitly {@link Game.BaoHuInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.BaoHuInfo
         * @static
         * @param {Game.IBaoHuInfo} message BaoHuInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BaoHuInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.baoHuInfo != null && message.baoHuInfo.length)
                for (var i = 0; i < message.baoHuInfo.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.baoHuInfo[i]);
            return writer;
        };

        /**
         * Encodes the specified BaoHuInfo message, length delimited. Does not implicitly {@link Game.BaoHuInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.BaoHuInfo
         * @static
         * @param {Game.IBaoHuInfo} message BaoHuInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BaoHuInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BaoHuInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.BaoHuInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.BaoHuInfo} BaoHuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BaoHuInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.BaoHuInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.baoHuInfo && message.baoHuInfo.length))
                        message.baoHuInfo = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.baoHuInfo.push(reader.int32());
                    } else
                        message.baoHuInfo.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BaoHuInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.BaoHuInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.BaoHuInfo} BaoHuInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BaoHuInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BaoHuInfo message.
         * @function verify
         * @memberof Game.BaoHuInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BaoHuInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.baoHuInfo != null && message.hasOwnProperty("baoHuInfo")) {
                if (!Array.isArray(message.baoHuInfo))
                    return "baoHuInfo: array expected";
                for (var i = 0; i < message.baoHuInfo.length; ++i)
                    if (!$util.isInteger(message.baoHuInfo[i]))
                        return "baoHuInfo: integer[] expected";
            }
            return null;
        };

        return BaoHuInfo;
    })();

    Game.BuHuaZhaPai = (function() {

        /**
         * Properties of a BuHuaZhaPai.
         * @memberof Game
         * @interface IBuHuaZhaPai
         * @property {number|null} [seatId] BuHuaZhaPai seatId
         * @property {Array.<number>|null} [cards] BuHuaZhaPai cards
         * @property {boolean|null} [isBanker] BuHuaZhaPai isBanker
         * @property {number|null} [remainCardNum] BuHuaZhaPai remainCardNum
         */

        /**
         * Constructs a new BuHuaZhaPai.
         * @memberof Game
         * @classdesc Represents a BuHuaZhaPai.
         * @implements IBuHuaZhaPai
         * @constructor
         * @param {Game.IBuHuaZhaPai=} [properties] Properties to set
         */
        function BuHuaZhaPai(properties) {
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BuHuaZhaPai seatId.
         * @member {number} seatId
         * @memberof Game.BuHuaZhaPai
         * @instance
         */
        BuHuaZhaPai.prototype.seatId = 0;

        /**
         * BuHuaZhaPai cards.
         * @member {Array.<number>} cards
         * @memberof Game.BuHuaZhaPai
         * @instance
         */
        BuHuaZhaPai.prototype.cards = $util.emptyArray;

        /**
         * BuHuaZhaPai isBanker.
         * @member {boolean} isBanker
         * @memberof Game.BuHuaZhaPai
         * @instance
         */
        BuHuaZhaPai.prototype.isBanker = false;

        /**
         * BuHuaZhaPai remainCardNum.
         * @member {number} remainCardNum
         * @memberof Game.BuHuaZhaPai
         * @instance
         */
        BuHuaZhaPai.prototype.remainCardNum = 0;

        /**
         * Creates a new BuHuaZhaPai instance using the specified properties.
         * @function create
         * @memberof Game.BuHuaZhaPai
         * @static
         * @param {Game.IBuHuaZhaPai=} [properties] Properties to set
         * @returns {Game.BuHuaZhaPai} BuHuaZhaPai instance
         */
        BuHuaZhaPai.create = function create(properties) {
            return new BuHuaZhaPai(properties);
        };

        /**
         * Encodes the specified BuHuaZhaPai message. Does not implicitly {@link Game.BuHuaZhaPai.verify|verify} messages.
         * @function encode
         * @memberof Game.BuHuaZhaPai
         * @static
         * @param {Game.IBuHuaZhaPai} message BuHuaZhaPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BuHuaZhaPai.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.cards[i]);
            if (message.isBanker != null && message.hasOwnProperty("isBanker"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.isBanker);
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.remainCardNum);
            return writer;
        };

        /**
         * Encodes the specified BuHuaZhaPai message, length delimited. Does not implicitly {@link Game.BuHuaZhaPai.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.BuHuaZhaPai
         * @static
         * @param {Game.IBuHuaZhaPai} message BuHuaZhaPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BuHuaZhaPai.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BuHuaZhaPai message from the specified reader or buffer.
         * @function decode
         * @memberof Game.BuHuaZhaPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.BuHuaZhaPai} BuHuaZhaPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BuHuaZhaPai.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.BuHuaZhaPai();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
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
                    message.isBanker = reader.bool();
                    break;
                case 4:
                    message.remainCardNum = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BuHuaZhaPai message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.BuHuaZhaPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.BuHuaZhaPai} BuHuaZhaPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BuHuaZhaPai.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BuHuaZhaPai message.
         * @function verify
         * @memberof Game.BuHuaZhaPai
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BuHuaZhaPai.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.isBanker != null && message.hasOwnProperty("isBanker"))
                if (typeof message.isBanker !== "boolean")
                    return "isBanker: boolean expected";
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                if (!$util.isInteger(message.remainCardNum))
                    return "remainCardNum: integer expected";
            return null;
        };

        return BuHuaZhaPai;
    })();

    Game.BaoPai = (function() {

        /**
         * Properties of a BaoPai.
         * @memberof Game
         * @interface IBaoPai
         * @property {number|null} [seatId] BaoPai seatId
         * @property {Array.<number|Long>|null} [tingSeatId] BaoPai tingSeatId
         * @property {Array.<number>|null} [cards] BaoPai cards
         * @property {number|null} [status] BaoPai status
         * @property {number|null} [showType] BaoPai showType
         * @property {number|null} [curSeat] BaoPai curSeat
         */

        /**
         * Constructs a new BaoPai.
         * @memberof Game
         * @classdesc Represents a BaoPai.
         * @implements IBaoPai
         * @constructor
         * @param {Game.IBaoPai=} [properties] Properties to set
         */
        function BaoPai(properties) {
            this.tingSeatId = [];
            this.cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BaoPai seatId.
         * @member {number} seatId
         * @memberof Game.BaoPai
         * @instance
         */
        BaoPai.prototype.seatId = 0;

        /**
         * BaoPai tingSeatId.
         * @member {Array.<number|Long>} tingSeatId
         * @memberof Game.BaoPai
         * @instance
         */
        BaoPai.prototype.tingSeatId = $util.emptyArray;

        /**
         * BaoPai cards.
         * @member {Array.<number>} cards
         * @memberof Game.BaoPai
         * @instance
         */
        BaoPai.prototype.cards = $util.emptyArray;

        /**
         * BaoPai status.
         * @member {number} status
         * @memberof Game.BaoPai
         * @instance
         */
        BaoPai.prototype.status = 0;

        /**
         * BaoPai showType.
         * @member {number} showType
         * @memberof Game.BaoPai
         * @instance
         */
        BaoPai.prototype.showType = 0;

        /**
         * BaoPai curSeat.
         * @member {number} curSeat
         * @memberof Game.BaoPai
         * @instance
         */
        BaoPai.prototype.curSeat = 0;

        /**
         * Creates a new BaoPai instance using the specified properties.
         * @function create
         * @memberof Game.BaoPai
         * @static
         * @param {Game.IBaoPai=} [properties] Properties to set
         * @returns {Game.BaoPai} BaoPai instance
         */
        BaoPai.create = function create(properties) {
            return new BaoPai(properties);
        };

        /**
         * Encodes the specified BaoPai message. Does not implicitly {@link Game.BaoPai.verify|verify} messages.
         * @function encode
         * @memberof Game.BaoPai
         * @static
         * @param {Game.IBaoPai} message BaoPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BaoPai.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.tingSeatId != null && message.tingSeatId.length)
                for (var i = 0; i < message.tingSeatId.length; ++i)
                    writer.uint32(/* id 2, wireType 0 =*/16).int64(message.tingSeatId[i]);
            if (message.cards != null && message.cards.length)
                for (var i = 0; i < message.cards.length; ++i)
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.cards[i]);
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.status);
            if (message.showType != null && message.hasOwnProperty("showType"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.showType);
            if (message.curSeat != null && message.hasOwnProperty("curSeat"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.curSeat);
            return writer;
        };

        /**
         * Encodes the specified BaoPai message, length delimited. Does not implicitly {@link Game.BaoPai.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.BaoPai
         * @static
         * @param {Game.IBaoPai} message BaoPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BaoPai.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BaoPai message from the specified reader or buffer.
         * @function decode
         * @memberof Game.BaoPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.BaoPai} BaoPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BaoPai.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.BaoPai();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    if (!(message.tingSeatId && message.tingSeatId.length))
                        message.tingSeatId = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.tingSeatId.push(reader.int64());
                    } else
                        message.tingSeatId.push(reader.int64());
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
                    message.status = reader.int32();
                    break;
                case 5:
                    message.showType = reader.int32();
                    break;
                case 6:
                    message.curSeat = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a BaoPai message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.BaoPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.BaoPai} BaoPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BaoPai.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BaoPai message.
         * @function verify
         * @memberof Game.BaoPai
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BaoPai.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.tingSeatId != null && message.hasOwnProperty("tingSeatId")) {
                if (!Array.isArray(message.tingSeatId))
                    return "tingSeatId: array expected";
                for (var i = 0; i < message.tingSeatId.length; ++i)
                    if (!$util.isInteger(message.tingSeatId[i]) && !(message.tingSeatId[i] && $util.isInteger(message.tingSeatId[i].low) && $util.isInteger(message.tingSeatId[i].high)))
                        return "tingSeatId: integer|Long[] expected";
            }
            if (message.cards != null && message.hasOwnProperty("cards")) {
                if (!Array.isArray(message.cards))
                    return "cards: array expected";
                for (var i = 0; i < message.cards.length; ++i)
                    if (!$util.isInteger(message.cards[i]))
                        return "cards: integer[] expected";
            }
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.showType != null && message.hasOwnProperty("showType"))
                if (!$util.isInteger(message.showType))
                    return "showType: integer expected";
            if (message.curSeat != null && message.hasOwnProperty("curSeat"))
                if (!$util.isInteger(message.curSeat))
                    return "curSeat: integer expected";
            return null;
        };

        return BaoPai;
    })();

    Game.HuanBao = (function() {

        /**
         * Properties of a HuanBao.
         * @memberof Game
         * @interface IHuanBao
         * @property {number|null} [seatId] HuanBao seatId
         * @property {number|null} [curSeat] HuanBao curSeat
         * @property {number|null} [new_cards] HuanBao new_cards
         * @property {Array.<number>|null} [old_cards] HuanBao old_cards
         * @property {number|null} [status] HuanBao status
         * @property {number|null} [showType] HuanBao showType
         * @property {number|null} [remainCardCount] HuanBao remainCardCount
         */

        /**
         * Constructs a new HuanBao.
         * @memberof Game
         * @classdesc Represents a HuanBao.
         * @implements IHuanBao
         * @constructor
         * @param {Game.IHuanBao=} [properties] Properties to set
         */
        function HuanBao(properties) {
            this.old_cards = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuanBao seatId.
         * @member {number} seatId
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.seatId = 0;

        /**
         * HuanBao curSeat.
         * @member {number} curSeat
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.curSeat = 0;

        /**
         * HuanBao new_cards.
         * @member {number} new_cards
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.new_cards = 0;

        /**
         * HuanBao old_cards.
         * @member {Array.<number>} old_cards
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.old_cards = $util.emptyArray;

        /**
         * HuanBao status.
         * @member {number} status
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.status = 0;

        /**
         * HuanBao showType.
         * @member {number} showType
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.showType = 0;

        /**
         * HuanBao remainCardCount.
         * @member {number} remainCardCount
         * @memberof Game.HuanBao
         * @instance
         */
        HuanBao.prototype.remainCardCount = 0;

        /**
         * Creates a new HuanBao instance using the specified properties.
         * @function create
         * @memberof Game.HuanBao
         * @static
         * @param {Game.IHuanBao=} [properties] Properties to set
         * @returns {Game.HuanBao} HuanBao instance
         */
        HuanBao.create = function create(properties) {
            return new HuanBao(properties);
        };

        /**
         * Encodes the specified HuanBao message. Does not implicitly {@link Game.HuanBao.verify|verify} messages.
         * @function encode
         * @memberof Game.HuanBao
         * @static
         * @param {Game.IHuanBao} message HuanBao message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanBao.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.curSeat != null && message.hasOwnProperty("curSeat"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.curSeat);
            if (message.new_cards != null && message.hasOwnProperty("new_cards"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.new_cards);
            if (message.old_cards != null && message.old_cards.length)
                for (var i = 0; i < message.old_cards.length; ++i)
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.old_cards[i]);
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.status);
            if (message.showType != null && message.hasOwnProperty("showType"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.showType);
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.remainCardCount);
            return writer;
        };

        /**
         * Encodes the specified HuanBao message, length delimited. Does not implicitly {@link Game.HuanBao.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.HuanBao
         * @static
         * @param {Game.IHuanBao} message HuanBao message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanBao.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuanBao message from the specified reader or buffer.
         * @function decode
         * @memberof Game.HuanBao
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.HuanBao} HuanBao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanBao.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.HuanBao();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.curSeat = reader.int32();
                    break;
                case 3:
                    message.new_cards = reader.int32();
                    break;
                case 4:
                    if (!(message.old_cards && message.old_cards.length))
                        message.old_cards = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.old_cards.push(reader.int32());
                    } else
                        message.old_cards.push(reader.int32());
                    break;
                case 5:
                    message.status = reader.int32();
                    break;
                case 6:
                    message.showType = reader.int32();
                    break;
                case 7:
                    message.remainCardCount = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuanBao message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.HuanBao
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.HuanBao} HuanBao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanBao.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuanBao message.
         * @function verify
         * @memberof Game.HuanBao
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuanBao.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.curSeat != null && message.hasOwnProperty("curSeat"))
                if (!$util.isInteger(message.curSeat))
                    return "curSeat: integer expected";
            if (message.new_cards != null && message.hasOwnProperty("new_cards"))
                if (!$util.isInteger(message.new_cards))
                    return "new_cards: integer expected";
            if (message.old_cards != null && message.hasOwnProperty("old_cards")) {
                if (!Array.isArray(message.old_cards))
                    return "old_cards: array expected";
                for (var i = 0; i < message.old_cards.length; ++i)
                    if (!$util.isInteger(message.old_cards[i]))
                        return "old_cards: integer[] expected";
            }
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.showType != null && message.hasOwnProperty("showType"))
                if (!$util.isInteger(message.showType))
                    return "showType: integer expected";
            if (message.remainCardCount != null && message.hasOwnProperty("remainCardCount"))
                if (!$util.isInteger(message.remainCardCount))
                    return "remainCardCount: integer expected";
            return null;
        };

        return HuanBao;
    })();

    Game.KeGroupInfo = (function() {

        /**
         * Properties of a KeGroupInfo.
         * @memberof Game
         * @interface IKeGroupInfo
         * @property {Array.<Common.ICards>|null} [groupList] KeGroupInfo groupList
         */

        /**
         * Constructs a new KeGroupInfo.
         * @memberof Game
         * @classdesc Represents a KeGroupInfo.
         * @implements IKeGroupInfo
         * @constructor
         * @param {Game.IKeGroupInfo=} [properties] Properties to set
         */
        function KeGroupInfo(properties) {
            this.groupList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * KeGroupInfo groupList.
         * @member {Array.<Common.ICards>} groupList
         * @memberof Game.KeGroupInfo
         * @instance
         */
        KeGroupInfo.prototype.groupList = $util.emptyArray;

        /**
         * Creates a new KeGroupInfo instance using the specified properties.
         * @function create
         * @memberof Game.KeGroupInfo
         * @static
         * @param {Game.IKeGroupInfo=} [properties] Properties to set
         * @returns {Game.KeGroupInfo} KeGroupInfo instance
         */
        KeGroupInfo.create = function create(properties) {
            return new KeGroupInfo(properties);
        };

        /**
         * Encodes the specified KeGroupInfo message. Does not implicitly {@link Game.KeGroupInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.KeGroupInfo
         * @static
         * @param {Game.IKeGroupInfo} message KeGroupInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeGroupInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.groupList != null && message.groupList.length)
                for (var i = 0; i < message.groupList.length; ++i)
                    $root.Common.Cards.encode(message.groupList[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified KeGroupInfo message, length delimited. Does not implicitly {@link Game.KeGroupInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.KeGroupInfo
         * @static
         * @param {Game.IKeGroupInfo} message KeGroupInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeGroupInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a KeGroupInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.KeGroupInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.KeGroupInfo} KeGroupInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeGroupInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.KeGroupInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.groupList && message.groupList.length))
                        message.groupList = [];
                    message.groupList.push($root.Common.Cards.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a KeGroupInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.KeGroupInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.KeGroupInfo} KeGroupInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeGroupInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a KeGroupInfo message.
         * @function verify
         * @memberof Game.KeGroupInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        KeGroupInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.groupList != null && message.hasOwnProperty("groupList")) {
                if (!Array.isArray(message.groupList))
                    return "groupList: array expected";
                for (var i = 0; i < message.groupList.length; ++i) {
                    var error = $root.Common.Cards.verify(message.groupList[i]);
                    if (error)
                        return "groupList." + error;
                }
            }
            return null;
        };

        return KeGroupInfo;
    })();

    Game.UserChoseGroups = (function() {

        /**
         * Properties of a UserChoseGroups.
         * @memberof Game
         * @interface IUserChoseGroups
         * @property {Game.IKeGroupInfo|null} [chosenGroups] UserChoseGroups chosenGroups
         * @property {number|null} [seatId] UserChoseGroups seatId
         */

        /**
         * Constructs a new UserChoseGroups.
         * @memberof Game
         * @classdesc Represents a UserChoseGroups.
         * @implements IUserChoseGroups
         * @constructor
         * @param {Game.IUserChoseGroups=} [properties] Properties to set
         */
        function UserChoseGroups(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserChoseGroups chosenGroups.
         * @member {Game.IKeGroupInfo|null|undefined} chosenGroups
         * @memberof Game.UserChoseGroups
         * @instance
         */
        UserChoseGroups.prototype.chosenGroups = null;

        /**
         * UserChoseGroups seatId.
         * @member {number} seatId
         * @memberof Game.UserChoseGroups
         * @instance
         */
        UserChoseGroups.prototype.seatId = 0;

        /**
         * Creates a new UserChoseGroups instance using the specified properties.
         * @function create
         * @memberof Game.UserChoseGroups
         * @static
         * @param {Game.IUserChoseGroups=} [properties] Properties to set
         * @returns {Game.UserChoseGroups} UserChoseGroups instance
         */
        UserChoseGroups.create = function create(properties) {
            return new UserChoseGroups(properties);
        };

        /**
         * Encodes the specified UserChoseGroups message. Does not implicitly {@link Game.UserChoseGroups.verify|verify} messages.
         * @function encode
         * @memberof Game.UserChoseGroups
         * @static
         * @param {Game.IUserChoseGroups} message UserChoseGroups message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserChoseGroups.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.chosenGroups != null && message.hasOwnProperty("chosenGroups"))
                $root.Game.KeGroupInfo.encode(message.chosenGroups, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seatId);
            return writer;
        };

        /**
         * Encodes the specified UserChoseGroups message, length delimited. Does not implicitly {@link Game.UserChoseGroups.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserChoseGroups
         * @static
         * @param {Game.IUserChoseGroups} message UserChoseGroups message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserChoseGroups.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserChoseGroups message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserChoseGroups
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserChoseGroups} UserChoseGroups
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserChoseGroups.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserChoseGroups();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.chosenGroups = $root.Game.KeGroupInfo.decode(reader, reader.uint32());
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
         * Decodes a UserChoseGroups message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserChoseGroups
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserChoseGroups} UserChoseGroups
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserChoseGroups.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserChoseGroups message.
         * @function verify
         * @memberof Game.UserChoseGroups
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserChoseGroups.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.chosenGroups != null && message.hasOwnProperty("chosenGroups")) {
                var error = $root.Game.KeGroupInfo.verify(message.chosenGroups);
                if (error)
                    return "chosenGroups." + error;
            }
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            return null;
        };

        return UserChoseGroups;
    })();

    Game.UserDuResult = (function() {

        /**
         * Properties of a UserDuResult.
         * @memberof Game
         * @interface IUserDuResult
         * @property {number|null} [isDu] UserDuResult isDu
         * @property {number|null} [seatId] UserDuResult seatId
         */

        /**
         * Constructs a new UserDuResult.
         * @memberof Game
         * @classdesc Represents a UserDuResult.
         * @implements IUserDuResult
         * @constructor
         * @param {Game.IUserDuResult=} [properties] Properties to set
         */
        function UserDuResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserDuResult isDu.
         * @member {number} isDu
         * @memberof Game.UserDuResult
         * @instance
         */
        UserDuResult.prototype.isDu = 0;

        /**
         * UserDuResult seatId.
         * @member {number} seatId
         * @memberof Game.UserDuResult
         * @instance
         */
        UserDuResult.prototype.seatId = 0;

        /**
         * Creates a new UserDuResult instance using the specified properties.
         * @function create
         * @memberof Game.UserDuResult
         * @static
         * @param {Game.IUserDuResult=} [properties] Properties to set
         * @returns {Game.UserDuResult} UserDuResult instance
         */
        UserDuResult.create = function create(properties) {
            return new UserDuResult(properties);
        };

        /**
         * Encodes the specified UserDuResult message. Does not implicitly {@link Game.UserDuResult.verify|verify} messages.
         * @function encode
         * @memberof Game.UserDuResult
         * @static
         * @param {Game.IUserDuResult} message UserDuResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDuResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.isDu != null && message.hasOwnProperty("isDu"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.isDu);
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.seatId);
            return writer;
        };

        /**
         * Encodes the specified UserDuResult message, length delimited. Does not implicitly {@link Game.UserDuResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserDuResult
         * @static
         * @param {Game.IUserDuResult} message UserDuResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDuResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserDuResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserDuResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserDuResult} UserDuResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserDuResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserDuResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.isDu = reader.int32();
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
         * Decodes a UserDuResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserDuResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserDuResult} UserDuResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserDuResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserDuResult message.
         * @function verify
         * @memberof Game.UserDuResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserDuResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.isDu != null && message.hasOwnProperty("isDu"))
                if (!$util.isInteger(message.isDu))
                    return "isDu: integer expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            return null;
        };

        return UserDuResult;
    })();

    Game.RestoreDiao = (function() {

        /**
         * Properties of a RestoreDiao.
         * @memberof Game
         * @interface IRestoreDiao
         * @property {number|null} [seatId] RestoreDiao seatId
         * @property {number|null} [laiZiCard] RestoreDiao laiZiCard
         * @property {number|null} [nativeCard] RestoreDiao nativeCard
         * @property {Game.IHandCard|null} [handCard] RestoreDiao handCard
         */

        /**
         * Constructs a new RestoreDiao.
         * @memberof Game
         * @classdesc Represents a RestoreDiao.
         * @implements IRestoreDiao
         * @constructor
         * @param {Game.IRestoreDiao=} [properties] Properties to set
         */
        function RestoreDiao(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RestoreDiao seatId.
         * @member {number} seatId
         * @memberof Game.RestoreDiao
         * @instance
         */
        RestoreDiao.prototype.seatId = 0;

        /**
         * RestoreDiao laiZiCard.
         * @member {number} laiZiCard
         * @memberof Game.RestoreDiao
         * @instance
         */
        RestoreDiao.prototype.laiZiCard = 0;

        /**
         * RestoreDiao nativeCard.
         * @member {number} nativeCard
         * @memberof Game.RestoreDiao
         * @instance
         */
        RestoreDiao.prototype.nativeCard = 0;

        /**
         * RestoreDiao handCard.
         * @member {Game.IHandCard|null|undefined} handCard
         * @memberof Game.RestoreDiao
         * @instance
         */
        RestoreDiao.prototype.handCard = null;

        /**
         * Creates a new RestoreDiao instance using the specified properties.
         * @function create
         * @memberof Game.RestoreDiao
         * @static
         * @param {Game.IRestoreDiao=} [properties] Properties to set
         * @returns {Game.RestoreDiao} RestoreDiao instance
         */
        RestoreDiao.create = function create(properties) {
            return new RestoreDiao(properties);
        };

        /**
         * Encodes the specified RestoreDiao message. Does not implicitly {@link Game.RestoreDiao.verify|verify} messages.
         * @function encode
         * @memberof Game.RestoreDiao
         * @static
         * @param {Game.IRestoreDiao} message RestoreDiao message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RestoreDiao.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.laiZiCard != null && message.hasOwnProperty("laiZiCard"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.laiZiCard);
            if (message.nativeCard != null && message.hasOwnProperty("nativeCard"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.nativeCard);
            if (message.handCard != null && message.hasOwnProperty("handCard"))
                $root.Game.HandCard.encode(message.handCard, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified RestoreDiao message, length delimited. Does not implicitly {@link Game.RestoreDiao.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.RestoreDiao
         * @static
         * @param {Game.IRestoreDiao} message RestoreDiao message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RestoreDiao.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RestoreDiao message from the specified reader or buffer.
         * @function decode
         * @memberof Game.RestoreDiao
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.RestoreDiao} RestoreDiao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RestoreDiao.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.RestoreDiao();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.laiZiCard = reader.int32();
                    break;
                case 3:
                    message.nativeCard = reader.int32();
                    break;
                case 4:
                    message.handCard = $root.Game.HandCard.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RestoreDiao message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.RestoreDiao
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.RestoreDiao} RestoreDiao
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RestoreDiao.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RestoreDiao message.
         * @function verify
         * @memberof Game.RestoreDiao
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RestoreDiao.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.laiZiCard != null && message.hasOwnProperty("laiZiCard"))
                if (!$util.isInteger(message.laiZiCard))
                    return "laiZiCard: integer expected";
            if (message.nativeCard != null && message.hasOwnProperty("nativeCard"))
                if (!$util.isInteger(message.nativeCard))
                    return "nativeCard: integer expected";
            if (message.handCard != null && message.hasOwnProperty("handCard")) {
                var error = $root.Game.HandCard.verify(message.handCard);
                if (error)
                    return "handCard." + error;
            }
            return null;
        };

        return RestoreDiao;
    })();

    Game.NextOperationUser = (function() {

        /**
         * Properties of a NextOperationUser.
         * @memberof Game
         * @interface INextOperationUser
         * @property {number|null} [seatId] NextOperationUser seatId
         * @property {string|null} [customStr] NextOperationUser customStr
         */

        /**
         * Constructs a new NextOperationUser.
         * @memberof Game
         * @classdesc Represents a NextOperationUser.
         * @implements INextOperationUser
         * @constructor
         * @param {Game.INextOperationUser=} [properties] Properties to set
         */
        function NextOperationUser(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * NextOperationUser seatId.
         * @member {number} seatId
         * @memberof Game.NextOperationUser
         * @instance
         */
        NextOperationUser.prototype.seatId = 0;

        /**
         * NextOperationUser customStr.
         * @member {string} customStr
         * @memberof Game.NextOperationUser
         * @instance
         */
        NextOperationUser.prototype.customStr = "";

        /**
         * Creates a new NextOperationUser instance using the specified properties.
         * @function create
         * @memberof Game.NextOperationUser
         * @static
         * @param {Game.INextOperationUser=} [properties] Properties to set
         * @returns {Game.NextOperationUser} NextOperationUser instance
         */
        NextOperationUser.create = function create(properties) {
            return new NextOperationUser(properties);
        };

        /**
         * Encodes the specified NextOperationUser message. Does not implicitly {@link Game.NextOperationUser.verify|verify} messages.
         * @function encode
         * @memberof Game.NextOperationUser
         * @static
         * @param {Game.INextOperationUser} message NextOperationUser message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NextOperationUser.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.customStr);
            return writer;
        };

        /**
         * Encodes the specified NextOperationUser message, length delimited. Does not implicitly {@link Game.NextOperationUser.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.NextOperationUser
         * @static
         * @param {Game.INextOperationUser} message NextOperationUser message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NextOperationUser.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a NextOperationUser message from the specified reader or buffer.
         * @function decode
         * @memberof Game.NextOperationUser
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.NextOperationUser} NextOperationUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NextOperationUser.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.NextOperationUser();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.customStr = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a NextOperationUser message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.NextOperationUser
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.NextOperationUser} NextOperationUser
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NextOperationUser.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a NextOperationUser message.
         * @function verify
         * @memberof Game.NextOperationUser
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        NextOperationUser.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                if (!$util.isString(message.customStr))
                    return "customStr: string expected";
            return null;
        };

        return NextOperationUser;
    })();

    Game.CheckVersionResult = (function() {

        /**
         * Properties of a CheckVersionResult.
         * @memberof Game
         * @interface ICheckVersionResult
         * @property {string|null} [result] CheckVersionResult result
         * @property {string|null} [msg] CheckVersionResult msg
         * @property {string|null} [customStr] CheckVersionResult customStr
         */

        /**
         * Constructs a new CheckVersionResult.
         * @memberof Game
         * @classdesc Represents a CheckVersionResult.
         * @implements ICheckVersionResult
         * @constructor
         * @param {Game.ICheckVersionResult=} [properties] Properties to set
         */
        function CheckVersionResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CheckVersionResult result.
         * @member {string} result
         * @memberof Game.CheckVersionResult
         * @instance
         */
        CheckVersionResult.prototype.result = "";

        /**
         * CheckVersionResult msg.
         * @member {string} msg
         * @memberof Game.CheckVersionResult
         * @instance
         */
        CheckVersionResult.prototype.msg = "";

        /**
         * CheckVersionResult customStr.
         * @member {string} customStr
         * @memberof Game.CheckVersionResult
         * @instance
         */
        CheckVersionResult.prototype.customStr = "";

        /**
         * Creates a new CheckVersionResult instance using the specified properties.
         * @function create
         * @memberof Game.CheckVersionResult
         * @static
         * @param {Game.ICheckVersionResult=} [properties] Properties to set
         * @returns {Game.CheckVersionResult} CheckVersionResult instance
         */
        CheckVersionResult.create = function create(properties) {
            return new CheckVersionResult(properties);
        };

        /**
         * Encodes the specified CheckVersionResult message. Does not implicitly {@link Game.CheckVersionResult.verify|verify} messages.
         * @function encode
         * @memberof Game.CheckVersionResult
         * @static
         * @param {Game.ICheckVersionResult} message CheckVersionResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CheckVersionResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.result != null && message.hasOwnProperty("result"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.result);
            if (message.msg != null && message.hasOwnProperty("msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.customStr);
            return writer;
        };

        /**
         * Encodes the specified CheckVersionResult message, length delimited. Does not implicitly {@link Game.CheckVersionResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.CheckVersionResult
         * @static
         * @param {Game.ICheckVersionResult} message CheckVersionResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CheckVersionResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CheckVersionResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.CheckVersionResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.CheckVersionResult} CheckVersionResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CheckVersionResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.CheckVersionResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.result = reader.string();
                    break;
                case 2:
                    message.msg = reader.string();
                    break;
                case 3:
                    message.customStr = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CheckVersionResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.CheckVersionResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.CheckVersionResult} CheckVersionResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CheckVersionResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CheckVersionResult message.
         * @function verify
         * @memberof Game.CheckVersionResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CheckVersionResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.result != null && message.hasOwnProperty("result"))
                if (!$util.isString(message.result))
                    return "result: string expected";
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                if (!$util.isString(message.customStr))
                    return "customStr: string expected";
            return null;
        };

        return CheckVersionResult;
    })();

    Game.CheckVersion = (function() {

        /**
         * Properties of a CheckVersion.
         * @memberof Game
         * @interface ICheckVersion
         * @property {string|null} [version] CheckVersion version
         * @property {string|null} [customStr] CheckVersion customStr
         */

        /**
         * Constructs a new CheckVersion.
         * @memberof Game
         * @classdesc Represents a CheckVersion.
         * @implements ICheckVersion
         * @constructor
         * @param {Game.ICheckVersion=} [properties] Properties to set
         */
        function CheckVersion(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CheckVersion version.
         * @member {string} version
         * @memberof Game.CheckVersion
         * @instance
         */
        CheckVersion.prototype.version = "";

        /**
         * CheckVersion customStr.
         * @member {string} customStr
         * @memberof Game.CheckVersion
         * @instance
         */
        CheckVersion.prototype.customStr = "";

        /**
         * Creates a new CheckVersion instance using the specified properties.
         * @function create
         * @memberof Game.CheckVersion
         * @static
         * @param {Game.ICheckVersion=} [properties] Properties to set
         * @returns {Game.CheckVersion} CheckVersion instance
         */
        CheckVersion.create = function create(properties) {
            return new CheckVersion(properties);
        };

        /**
         * Encodes the specified CheckVersion message. Does not implicitly {@link Game.CheckVersion.verify|verify} messages.
         * @function encode
         * @memberof Game.CheckVersion
         * @static
         * @param {Game.ICheckVersion} message CheckVersion message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CheckVersion.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.version != null && message.hasOwnProperty("version"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.version);
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.customStr);
            return writer;
        };

        /**
         * Encodes the specified CheckVersion message, length delimited. Does not implicitly {@link Game.CheckVersion.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.CheckVersion
         * @static
         * @param {Game.ICheckVersion} message CheckVersion message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CheckVersion.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CheckVersion message from the specified reader or buffer.
         * @function decode
         * @memberof Game.CheckVersion
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.CheckVersion} CheckVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CheckVersion.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.CheckVersion();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.version = reader.string();
                    break;
                case 2:
                    message.customStr = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CheckVersion message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.CheckVersion
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.CheckVersion} CheckVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CheckVersion.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CheckVersion message.
         * @function verify
         * @memberof Game.CheckVersion
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CheckVersion.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.version != null && message.hasOwnProperty("version"))
                if (!$util.isString(message.version))
                    return "version: string expected";
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                if (!$util.isString(message.customStr))
                    return "customStr: string expected";
            return null;
        };

        return CheckVersion;
    })();

    Game.DingLiPai = (function() {

        /**
         * Properties of a DingLiPai.
         * @memberof Game
         * @interface IDingLiPai
         * @property {string|null} [liPaiCards] DingLiPai liPaiCards
         */

        /**
         * Constructs a new DingLiPai.
         * @memberof Game
         * @classdesc Represents a DingLiPai.
         * @implements IDingLiPai
         * @constructor
         * @param {Game.IDingLiPai=} [properties] Properties to set
         */
        function DingLiPai(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DingLiPai liPaiCards.
         * @member {string} liPaiCards
         * @memberof Game.DingLiPai
         * @instance
         */
        DingLiPai.prototype.liPaiCards = "";

        /**
         * Creates a new DingLiPai instance using the specified properties.
         * @function create
         * @memberof Game.DingLiPai
         * @static
         * @param {Game.IDingLiPai=} [properties] Properties to set
         * @returns {Game.DingLiPai} DingLiPai instance
         */
        DingLiPai.create = function create(properties) {
            return new DingLiPai(properties);
        };

        /**
         * Encodes the specified DingLiPai message. Does not implicitly {@link Game.DingLiPai.verify|verify} messages.
         * @function encode
         * @memberof Game.DingLiPai
         * @static
         * @param {Game.IDingLiPai} message DingLiPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingLiPai.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.liPaiCards != null && message.hasOwnProperty("liPaiCards"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.liPaiCards);
            return writer;
        };

        /**
         * Encodes the specified DingLiPai message, length delimited. Does not implicitly {@link Game.DingLiPai.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DingLiPai
         * @static
         * @param {Game.IDingLiPai} message DingLiPai message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DingLiPai.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DingLiPai message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DingLiPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DingLiPai} DingLiPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingLiPai.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DingLiPai();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.liPaiCards = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DingLiPai message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.DingLiPai
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DingLiPai} DingLiPai
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DingLiPai.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DingLiPai message.
         * @function verify
         * @memberof Game.DingLiPai
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DingLiPai.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.liPaiCards != null && message.hasOwnProperty("liPaiCards"))
                if (!$util.isString(message.liPaiCards))
                    return "liPaiCards: string expected";
            return null;
        };

        return DingLiPai;
    })();

    Game.YouJinStatus = (function() {

        /**
         * Properties of a YouJinStatus.
         * @memberof Game
         * @interface IYouJinStatus
         * @property {number|null} [seatId] YouJinStatus seatId
         * @property {number|null} [youJinStatus] YouJinStatus youJinStatus
         */

        /**
         * Constructs a new YouJinStatus.
         * @memberof Game
         * @classdesc Represents a YouJinStatus.
         * @implements IYouJinStatus
         * @constructor
         * @param {Game.IYouJinStatus=} [properties] Properties to set
         */
        function YouJinStatus(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * YouJinStatus seatId.
         * @member {number} seatId
         * @memberof Game.YouJinStatus
         * @instance
         */
        YouJinStatus.prototype.seatId = 0;

        /**
         * YouJinStatus youJinStatus.
         * @member {number} youJinStatus
         * @memberof Game.YouJinStatus
         * @instance
         */
        YouJinStatus.prototype.youJinStatus = 0;

        /**
         * Creates a new YouJinStatus instance using the specified properties.
         * @function create
         * @memberof Game.YouJinStatus
         * @static
         * @param {Game.IYouJinStatus=} [properties] Properties to set
         * @returns {Game.YouJinStatus} YouJinStatus instance
         */
        YouJinStatus.create = function create(properties) {
            return new YouJinStatus(properties);
        };

        /**
         * Encodes the specified YouJinStatus message. Does not implicitly {@link Game.YouJinStatus.verify|verify} messages.
         * @function encode
         * @memberof Game.YouJinStatus
         * @static
         * @param {Game.IYouJinStatus} message YouJinStatus message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        YouJinStatus.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.youJinStatus != null && message.hasOwnProperty("youJinStatus"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.youJinStatus);
            return writer;
        };

        /**
         * Encodes the specified YouJinStatus message, length delimited. Does not implicitly {@link Game.YouJinStatus.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.YouJinStatus
         * @static
         * @param {Game.IYouJinStatus} message YouJinStatus message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        YouJinStatus.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a YouJinStatus message from the specified reader or buffer.
         * @function decode
         * @memberof Game.YouJinStatus
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.YouJinStatus} YouJinStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        YouJinStatus.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.YouJinStatus();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.seatId = reader.int32();
                    break;
                case 2:
                    message.youJinStatus = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a YouJinStatus message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.YouJinStatus
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.YouJinStatus} YouJinStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        YouJinStatus.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a YouJinStatus message.
         * @function verify
         * @memberof Game.YouJinStatus
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        YouJinStatus.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.youJinStatus != null && message.hasOwnProperty("youJinStatus"))
                if (!$util.isInteger(message.youJinStatus))
                    return "youJinStatus: integer expected";
            return null;
        };

        return YouJinStatus;
    })();

    Game.ResRulesConfig = (function() {

        /**
         * Properties of a ResRulesConfig.
         * @memberof Game
         * @interface IResRulesConfig
         * @property {string|null} [result] ResRulesConfig result
         * @property {string|null} [rulesConfig] ResRulesConfig rulesConfig
         * @property {string|null} [customStr] ResRulesConfig customStr
         */

        /**
         * Constructs a new ResRulesConfig.
         * @memberof Game
         * @classdesc Represents a ResRulesConfig.
         * @implements IResRulesConfig
         * @constructor
         * @param {Game.IResRulesConfig=} [properties] Properties to set
         */
        function ResRulesConfig(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ResRulesConfig result.
         * @member {string} result
         * @memberof Game.ResRulesConfig
         * @instance
         */
        ResRulesConfig.prototype.result = "";

        /**
         * ResRulesConfig rulesConfig.
         * @member {string} rulesConfig
         * @memberof Game.ResRulesConfig
         * @instance
         */
        ResRulesConfig.prototype.rulesConfig = "";

        /**
         * ResRulesConfig customStr.
         * @member {string} customStr
         * @memberof Game.ResRulesConfig
         * @instance
         */
        ResRulesConfig.prototype.customStr = "";

        /**
         * Creates a new ResRulesConfig instance using the specified properties.
         * @function create
         * @memberof Game.ResRulesConfig
         * @static
         * @param {Game.IResRulesConfig=} [properties] Properties to set
         * @returns {Game.ResRulesConfig} ResRulesConfig instance
         */
        ResRulesConfig.create = function create(properties) {
            return new ResRulesConfig(properties);
        };

        /**
         * Encodes the specified ResRulesConfig message. Does not implicitly {@link Game.ResRulesConfig.verify|verify} messages.
         * @function encode
         * @memberof Game.ResRulesConfig
         * @static
         * @param {Game.IResRulesConfig} message ResRulesConfig message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ResRulesConfig.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.result != null && message.hasOwnProperty("result"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.result);
            if (message.rulesConfig != null && message.hasOwnProperty("rulesConfig"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.rulesConfig);
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.customStr);
            return writer;
        };

        /**
         * Encodes the specified ResRulesConfig message, length delimited. Does not implicitly {@link Game.ResRulesConfig.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ResRulesConfig
         * @static
         * @param {Game.IResRulesConfig} message ResRulesConfig message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ResRulesConfig.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ResRulesConfig message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ResRulesConfig
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ResRulesConfig} ResRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ResRulesConfig.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ResRulesConfig();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.result = reader.string();
                    break;
                case 2:
                    message.rulesConfig = reader.string();
                    break;
                case 3:
                    message.customStr = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ResRulesConfig message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ResRulesConfig
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ResRulesConfig} ResRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ResRulesConfig.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ResRulesConfig message.
         * @function verify
         * @memberof Game.ResRulesConfig
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ResRulesConfig.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.result != null && message.hasOwnProperty("result"))
                if (!$util.isString(message.result))
                    return "result: string expected";
            if (message.rulesConfig != null && message.hasOwnProperty("rulesConfig"))
                if (!$util.isString(message.rulesConfig))
                    return "rulesConfig: string expected";
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                if (!$util.isString(message.customStr))
                    return "customStr: string expected";
            return null;
        };

        return ResRulesConfig;
    })();

    Game.ReqRulesConfig = (function() {

        /**
         * Properties of a ReqRulesConfig.
         * @memberof Game
         * @interface IReqRulesConfig
         * @property {string|null} [md5] ReqRulesConfig md5
         * @property {string|null} [customStr] ReqRulesConfig customStr
         */

        /**
         * Constructs a new ReqRulesConfig.
         * @memberof Game
         * @classdesc Represents a ReqRulesConfig.
         * @implements IReqRulesConfig
         * @constructor
         * @param {Game.IReqRulesConfig=} [properties] Properties to set
         */
        function ReqRulesConfig(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReqRulesConfig md5.
         * @member {string} md5
         * @memberof Game.ReqRulesConfig
         * @instance
         */
        ReqRulesConfig.prototype.md5 = "";

        /**
         * ReqRulesConfig customStr.
         * @member {string} customStr
         * @memberof Game.ReqRulesConfig
         * @instance
         */
        ReqRulesConfig.prototype.customStr = "";

        /**
         * Creates a new ReqRulesConfig instance using the specified properties.
         * @function create
         * @memberof Game.ReqRulesConfig
         * @static
         * @param {Game.IReqRulesConfig=} [properties] Properties to set
         * @returns {Game.ReqRulesConfig} ReqRulesConfig instance
         */
        ReqRulesConfig.create = function create(properties) {
            return new ReqRulesConfig(properties);
        };

        /**
         * Encodes the specified ReqRulesConfig message. Does not implicitly {@link Game.ReqRulesConfig.verify|verify} messages.
         * @function encode
         * @memberof Game.ReqRulesConfig
         * @static
         * @param {Game.IReqRulesConfig} message ReqRulesConfig message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReqRulesConfig.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.md5 != null && message.hasOwnProperty("md5"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.md5);
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.customStr);
            return writer;
        };

        /**
         * Encodes the specified ReqRulesConfig message, length delimited. Does not implicitly {@link Game.ReqRulesConfig.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.ReqRulesConfig
         * @static
         * @param {Game.IReqRulesConfig} message ReqRulesConfig message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReqRulesConfig.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ReqRulesConfig message from the specified reader or buffer.
         * @function decode
         * @memberof Game.ReqRulesConfig
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.ReqRulesConfig} ReqRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReqRulesConfig.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.ReqRulesConfig();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.md5 = reader.string();
                    break;
                case 2:
                    message.customStr = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ReqRulesConfig message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.ReqRulesConfig
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.ReqRulesConfig} ReqRulesConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReqRulesConfig.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ReqRulesConfig message.
         * @function verify
         * @memberof Game.ReqRulesConfig
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ReqRulesConfig.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.md5 != null && message.hasOwnProperty("md5"))
                if (!$util.isString(message.md5))
                    return "md5: string expected";
            if (message.customStr != null && message.hasOwnProperty("customStr"))
                if (!$util.isString(message.customStr))
                    return "customStr: string expected";
            return null;
        };

        return ReqRulesConfig;
    })();

    Game.DriverClientVars = (function() {

        /**
         * Properties of a DriverClientVars.
         * @memberof Game
         * @interface IDriverClientVars
         * @property {string|null} [vars] DriverClientVars vars
         */

        /**
         * Constructs a new DriverClientVars.
         * @memberof Game
         * @classdesc Represents a DriverClientVars.
         * @implements IDriverClientVars
         * @constructor
         * @param {Game.IDriverClientVars=} [properties] Properties to set
         */
        function DriverClientVars(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DriverClientVars vars.
         * @member {string} vars
         * @memberof Game.DriverClientVars
         * @instance
         */
        DriverClientVars.prototype.vars = "";

        /**
         * Creates a new DriverClientVars instance using the specified properties.
         * @function create
         * @memberof Game.DriverClientVars
         * @static
         * @param {Game.IDriverClientVars=} [properties] Properties to set
         * @returns {Game.DriverClientVars} DriverClientVars instance
         */
        DriverClientVars.create = function create(properties) {
            return new DriverClientVars(properties);
        };

        /**
         * Encodes the specified DriverClientVars message. Does not implicitly {@link Game.DriverClientVars.verify|verify} messages.
         * @function encode
         * @memberof Game.DriverClientVars
         * @static
         * @param {Game.IDriverClientVars} message DriverClientVars message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DriverClientVars.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.vars != null && message.hasOwnProperty("vars"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.vars);
            return writer;
        };

        /**
         * Encodes the specified DriverClientVars message, length delimited. Does not implicitly {@link Game.DriverClientVars.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.DriverClientVars
         * @static
         * @param {Game.IDriverClientVars} message DriverClientVars message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DriverClientVars.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DriverClientVars message from the specified reader or buffer.
         * @function decode
         * @memberof Game.DriverClientVars
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.DriverClientVars} DriverClientVars
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DriverClientVars.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.DriverClientVars();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.vars = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DriverClientVars message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.DriverClientVars
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.DriverClientVars} DriverClientVars
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DriverClientVars.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DriverClientVars message.
         * @function verify
         * @memberof Game.DriverClientVars
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DriverClientVars.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.vars != null && message.hasOwnProperty("vars"))
                if (!$util.isString(message.vars))
                    return "vars: string expected";
            return null;
        };

        return DriverClientVars;
    })();

    Game.PropInfo = (function() {

        /**
         * Properties of a PropInfo.
         * @memberof Game
         * @interface IPropInfo
         * @property {number|null} [propType] PropInfo propType
         * @property {number|Long|null} [propNum] PropInfo propNum
         */

        /**
         * Constructs a new PropInfo.
         * @memberof Game
         * @classdesc Represents a PropInfo.
         * @implements IPropInfo
         * @constructor
         * @param {Game.IPropInfo=} [properties] Properties to set
         */
        function PropInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PropInfo propType.
         * @member {number} propType
         * @memberof Game.PropInfo
         * @instance
         */
        PropInfo.prototype.propType = 0;

        /**
         * PropInfo propNum.
         * @member {number|Long} propNum
         * @memberof Game.PropInfo
         * @instance
         */
        PropInfo.prototype.propNum = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new PropInfo instance using the specified properties.
         * @function create
         * @memberof Game.PropInfo
         * @static
         * @param {Game.IPropInfo=} [properties] Properties to set
         * @returns {Game.PropInfo} PropInfo instance
         */
        PropInfo.create = function create(properties) {
            return new PropInfo(properties);
        };

        /**
         * Encodes the specified PropInfo message. Does not implicitly {@link Game.PropInfo.verify|verify} messages.
         * @function encode
         * @memberof Game.PropInfo
         * @static
         * @param {Game.IPropInfo} message PropInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PropInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.propType != null && message.hasOwnProperty("propType"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.propType);
            if (message.propNum != null && message.hasOwnProperty("propNum"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.propNum);
            return writer;
        };

        /**
         * Encodes the specified PropInfo message, length delimited. Does not implicitly {@link Game.PropInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.PropInfo
         * @static
         * @param {Game.IPropInfo} message PropInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PropInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PropInfo message from the specified reader or buffer.
         * @function decode
         * @memberof Game.PropInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.PropInfo} PropInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PropInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.PropInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.propType = reader.int32();
                    break;
                case 2:
                    message.propNum = reader.int64();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PropInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.PropInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.PropInfo} PropInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PropInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PropInfo message.
         * @function verify
         * @memberof Game.PropInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PropInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.propType != null && message.hasOwnProperty("propType"))
                if (!$util.isInteger(message.propType))
                    return "propType: integer expected";
            if (message.propNum != null && message.hasOwnProperty("propNum"))
                if (!$util.isInteger(message.propNum) && !(message.propNum && $util.isInteger(message.propNum.low) && $util.isInteger(message.propNum.high)))
                    return "propNum: integer|Long expected";
            return null;
        };

        return PropInfo;
    })();

    Game.UserUpdateProp = (function() {

        /**
         * Properties of a UserUpdateProp.
         * @memberof Game
         * @interface IUserUpdateProp
         * @property {Array.<number>|null} [propType] UserUpdateProp propType
         */

        /**
         * Constructs a new UserUpdateProp.
         * @memberof Game
         * @classdesc Represents a UserUpdateProp.
         * @implements IUserUpdateProp
         * @constructor
         * @param {Game.IUserUpdateProp=} [properties] Properties to set
         */
        function UserUpdateProp(properties) {
            this.propType = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserUpdateProp propType.
         * @member {Array.<number>} propType
         * @memberof Game.UserUpdateProp
         * @instance
         */
        UserUpdateProp.prototype.propType = $util.emptyArray;

        /**
         * Creates a new UserUpdateProp instance using the specified properties.
         * @function create
         * @memberof Game.UserUpdateProp
         * @static
         * @param {Game.IUserUpdateProp=} [properties] Properties to set
         * @returns {Game.UserUpdateProp} UserUpdateProp instance
         */
        UserUpdateProp.create = function create(properties) {
            return new UserUpdateProp(properties);
        };

        /**
         * Encodes the specified UserUpdateProp message. Does not implicitly {@link Game.UserUpdateProp.verify|verify} messages.
         * @function encode
         * @memberof Game.UserUpdateProp
         * @static
         * @param {Game.IUserUpdateProp} message UserUpdateProp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserUpdateProp.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.propType != null && message.propType.length)
                for (var i = 0; i < message.propType.length; ++i)
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.propType[i]);
            return writer;
        };

        /**
         * Encodes the specified UserUpdateProp message, length delimited. Does not implicitly {@link Game.UserUpdateProp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserUpdateProp
         * @static
         * @param {Game.IUserUpdateProp} message UserUpdateProp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserUpdateProp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserUpdateProp message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserUpdateProp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserUpdateProp} UserUpdateProp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserUpdateProp.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserUpdateProp();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.propType && message.propType.length))
                        message.propType = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.propType.push(reader.int32());
                    } else
                        message.propType.push(reader.int32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserUpdateProp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserUpdateProp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserUpdateProp} UserUpdateProp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserUpdateProp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserUpdateProp message.
         * @function verify
         * @memberof Game.UserUpdateProp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserUpdateProp.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.propType != null && message.hasOwnProperty("propType")) {
                if (!Array.isArray(message.propType))
                    return "propType: array expected";
                for (var i = 0; i < message.propType.length; ++i)
                    if (!$util.isInteger(message.propType[i]))
                        return "propType: integer[] expected";
            }
            return null;
        };

        return UserUpdateProp;
    })();

    Game.UserUpdatePropResult = (function() {

        /**
         * Properties of a UserUpdatePropResult.
         * @memberof Game
         * @interface IUserUpdatePropResult
         * @property {number|null} [seatId] UserUpdatePropResult seatId
         * @property {number|Long|null} [userId] UserUpdatePropResult userId
         * @property {Array.<Game.IPropInfo>|null} [propInfo] UserUpdatePropResult propInfo
         */

        /**
         * Constructs a new UserUpdatePropResult.
         * @memberof Game
         * @classdesc Represents a UserUpdatePropResult.
         * @implements IUserUpdatePropResult
         * @constructor
         * @param {Game.IUserUpdatePropResult=} [properties] Properties to set
         */
        function UserUpdatePropResult(properties) {
            this.propInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserUpdatePropResult seatId.
         * @member {number} seatId
         * @memberof Game.UserUpdatePropResult
         * @instance
         */
        UserUpdatePropResult.prototype.seatId = 0;

        /**
         * UserUpdatePropResult userId.
         * @member {number|Long} userId
         * @memberof Game.UserUpdatePropResult
         * @instance
         */
        UserUpdatePropResult.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserUpdatePropResult propInfo.
         * @member {Array.<Game.IPropInfo>} propInfo
         * @memberof Game.UserUpdatePropResult
         * @instance
         */
        UserUpdatePropResult.prototype.propInfo = $util.emptyArray;

        /**
         * Creates a new UserUpdatePropResult instance using the specified properties.
         * @function create
         * @memberof Game.UserUpdatePropResult
         * @static
         * @param {Game.IUserUpdatePropResult=} [properties] Properties to set
         * @returns {Game.UserUpdatePropResult} UserUpdatePropResult instance
         */
        UserUpdatePropResult.create = function create(properties) {
            return new UserUpdatePropResult(properties);
        };

        /**
         * Encodes the specified UserUpdatePropResult message. Does not implicitly {@link Game.UserUpdatePropResult.verify|verify} messages.
         * @function encode
         * @memberof Game.UserUpdatePropResult
         * @static
         * @param {Game.IUserUpdatePropResult} message UserUpdatePropResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserUpdatePropResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.seatId);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.userId);
            if (message.propInfo != null && message.propInfo.length)
                for (var i = 0; i < message.propInfo.length; ++i)
                    $root.Game.PropInfo.encode(message.propInfo[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified UserUpdatePropResult message, length delimited. Does not implicitly {@link Game.UserUpdatePropResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof Game.UserUpdatePropResult
         * @static
         * @param {Game.IUserUpdatePropResult} message UserUpdatePropResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserUpdatePropResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserUpdatePropResult message from the specified reader or buffer.
         * @function decode
         * @memberof Game.UserUpdatePropResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {Game.UserUpdatePropResult} UserUpdatePropResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserUpdatePropResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.Game.UserUpdatePropResult();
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
                    if (!(message.propInfo && message.propInfo.length))
                        message.propInfo = [];
                    message.propInfo.push($root.Game.PropInfo.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UserUpdatePropResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof Game.UserUpdatePropResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {Game.UserUpdatePropResult} UserUpdatePropResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserUpdatePropResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserUpdatePropResult message.
         * @function verify
         * @memberof Game.UserUpdatePropResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserUpdatePropResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.seatId != null && message.hasOwnProperty("seatId"))
                if (!$util.isInteger(message.seatId))
                    return "seatId: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.propInfo != null && message.hasOwnProperty("propInfo")) {
                if (!Array.isArray(message.propInfo))
                    return "propInfo: array expected";
                for (var i = 0; i < message.propInfo.length; ++i) {
                    var error = $root.Game.PropInfo.verify(message.propInfo[i]);
                    if (error)
                        return "propInfo." + error;
                }
            }
            return null;
        };

        return UserUpdatePropResult;
    })();

    return Game;
})();