/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const game = $root.game = (() => {

    /**
     * Namespace game.
     * @exports game
     * @namespace
     */
    const game = {};

    game.Envelope = (function() {

        /**
         * Properties of an Envelope.
         * @memberof game
         * @interface IEnvelope
         * @property {game.IConnectRequest|null} [connect_request] Envelope connect_request
         * @property {game.IConnectAck|null} [connect_ack] Envelope connect_ack
         * @property {game.IServerSnapshot|null} [server_snapshot] Envelope server_snapshot
         * @property {game.IStartProduct|null} [start_product] Envelope start_product
         * @property {game.IProgressUpdate|null} [progress_update] Envelope progress_update
         * @property {game.IProjectRef|null} [pause_project] Envelope pause_project
         * @property {game.IProjectRef|null} [resume_project] Envelope resume_project
         * @property {game.IListProjects|null} [list_projects] Envelope list_projects
         * @property {game.IProjectsList|null} [projects_list] Envelope projects_list
         * @property {game.IContentRequest|null} [content_request] Envelope content_request
         * @property {game.IContentView|null} [content] Envelope content
         * @property {game.ICreateProject|null} [create_project] Envelope create_project
         * @property {game.IProjectCreated|null} [project_created] Envelope project_created
         */

        /**
         * Constructs a new Envelope.
         * @memberof game
         * @classdesc Represents an Envelope.
         * @implements IEnvelope
         * @constructor
         * @param {game.IEnvelope=} [properties] Properties to set
         */
        function Envelope(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Envelope connect_request.
         * @member {game.IConnectRequest|null|undefined} connect_request
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.connect_request = null;

        /**
         * Envelope connect_ack.
         * @member {game.IConnectAck|null|undefined} connect_ack
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.connect_ack = null;

        /**
         * Envelope server_snapshot.
         * @member {game.IServerSnapshot|null|undefined} server_snapshot
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.server_snapshot = null;

        /**
         * Envelope start_product.
         * @member {game.IStartProduct|null|undefined} start_product
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.start_product = null;

        /**
         * Envelope progress_update.
         * @member {game.IProgressUpdate|null|undefined} progress_update
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.progress_update = null;

        /**
         * Envelope pause_project.
         * @member {game.IProjectRef|null|undefined} pause_project
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.pause_project = null;

        /**
         * Envelope resume_project.
         * @member {game.IProjectRef|null|undefined} resume_project
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.resume_project = null;

        /**
         * Envelope list_projects.
         * @member {game.IListProjects|null|undefined} list_projects
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.list_projects = null;

        /**
         * Envelope projects_list.
         * @member {game.IProjectsList|null|undefined} projects_list
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.projects_list = null;

        /**
         * Envelope content_request.
         * @member {game.IContentRequest|null|undefined} content_request
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.content_request = null;

        /**
         * Envelope content.
         * @member {game.IContentView|null|undefined} content
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.content = null;

        /**
         * Envelope create_project.
         * @member {game.ICreateProject|null|undefined} create_project
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.create_project = null;

        /**
         * Envelope project_created.
         * @member {game.IProjectCreated|null|undefined} project_created
         * @memberof game.Envelope
         * @instance
         */
        Envelope.prototype.project_created = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * Envelope payload.
         * @member {"connect_request"|"connect_ack"|"server_snapshot"|"start_product"|"progress_update"|"pause_project"|"resume_project"|"list_projects"|"projects_list"|"content_request"|"content"|"create_project"|"project_created"|undefined} payload
         * @memberof game.Envelope
         * @instance
         */
        Object.defineProperty(Envelope.prototype, "payload", {
            get: $util.oneOfGetter($oneOfFields = ["connect_request", "connect_ack", "server_snapshot", "start_product", "progress_update", "pause_project", "resume_project", "list_projects", "projects_list", "content_request", "content", "create_project", "project_created"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new Envelope instance using the specified properties.
         * @function create
         * @memberof game.Envelope
         * @static
         * @param {game.IEnvelope=} [properties] Properties to set
         * @returns {game.Envelope} Envelope instance
         */
        Envelope.create = function create(properties) {
            return new Envelope(properties);
        };

        /**
         * Encodes the specified Envelope message. Does not implicitly {@link game.Envelope.verify|verify} messages.
         * @function encode
         * @memberof game.Envelope
         * @static
         * @param {game.IEnvelope} message Envelope message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Envelope.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.connect_request != null && Object.hasOwnProperty.call(message, "connect_request"))
                $root.game.ConnectRequest.encode(message.connect_request, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.connect_ack != null && Object.hasOwnProperty.call(message, "connect_ack"))
                $root.game.ConnectAck.encode(message.connect_ack, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.server_snapshot != null && Object.hasOwnProperty.call(message, "server_snapshot"))
                $root.game.ServerSnapshot.encode(message.server_snapshot, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.start_product != null && Object.hasOwnProperty.call(message, "start_product"))
                $root.game.StartProduct.encode(message.start_product, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.progress_update != null && Object.hasOwnProperty.call(message, "progress_update"))
                $root.game.ProgressUpdate.encode(message.progress_update, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.pause_project != null && Object.hasOwnProperty.call(message, "pause_project"))
                $root.game.ProjectRef.encode(message.pause_project, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.resume_project != null && Object.hasOwnProperty.call(message, "resume_project"))
                $root.game.ProjectRef.encode(message.resume_project, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.list_projects != null && Object.hasOwnProperty.call(message, "list_projects"))
                $root.game.ListProjects.encode(message.list_projects, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.projects_list != null && Object.hasOwnProperty.call(message, "projects_list"))
                $root.game.ProjectsList.encode(message.projects_list, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            if (message.content_request != null && Object.hasOwnProperty.call(message, "content_request"))
                $root.game.ContentRequest.encode(message.content_request, writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                $root.game.ContentView.encode(message.content, writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.create_project != null && Object.hasOwnProperty.call(message, "create_project"))
                $root.game.CreateProject.encode(message.create_project, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.project_created != null && Object.hasOwnProperty.call(message, "project_created"))
                $root.game.ProjectCreated.encode(message.project_created, writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified Envelope message, length delimited. Does not implicitly {@link game.Envelope.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.Envelope
         * @static
         * @param {game.IEnvelope} message Envelope message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Envelope.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @function decode
         * @memberof game.Envelope
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.Envelope} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Envelope.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.Envelope();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.connect_request = $root.game.ConnectRequest.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.connect_ack = $root.game.ConnectAck.decode(reader, reader.uint32());
                        break;
                    }
                case 3: {
                        message.server_snapshot = $root.game.ServerSnapshot.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        message.start_product = $root.game.StartProduct.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        message.progress_update = $root.game.ProgressUpdate.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.pause_project = $root.game.ProjectRef.decode(reader, reader.uint32());
                        break;
                    }
                case 7: {
                        message.resume_project = $root.game.ProjectRef.decode(reader, reader.uint32());
                        break;
                    }
                case 8: {
                        message.list_projects = $root.game.ListProjects.decode(reader, reader.uint32());
                        break;
                    }
                case 9: {
                        message.projects_list = $root.game.ProjectsList.decode(reader, reader.uint32());
                        break;
                    }
                case 10: {
                        message.content_request = $root.game.ContentRequest.decode(reader, reader.uint32());
                        break;
                    }
                case 11: {
                        message.content = $root.game.ContentView.decode(reader, reader.uint32());
                        break;
                    }
                case 12: {
                        message.create_project = $root.game.CreateProject.decode(reader, reader.uint32());
                        break;
                    }
                case 13: {
                        message.project_created = $root.game.ProjectCreated.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an Envelope message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.Envelope
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.Envelope} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Envelope.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Envelope message.
         * @function verify
         * @memberof game.Envelope
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Envelope.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            let properties = {};
            if (message.connect_request != null && message.hasOwnProperty("connect_request")) {
                properties.payload = 1;
                {
                    let error = $root.game.ConnectRequest.verify(message.connect_request);
                    if (error)
                        return "connect_request." + error;
                }
            }
            if (message.connect_ack != null && message.hasOwnProperty("connect_ack")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ConnectAck.verify(message.connect_ack);
                    if (error)
                        return "connect_ack." + error;
                }
            }
            if (message.server_snapshot != null && message.hasOwnProperty("server_snapshot")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ServerSnapshot.verify(message.server_snapshot);
                    if (error)
                        return "server_snapshot." + error;
                }
            }
            if (message.start_product != null && message.hasOwnProperty("start_product")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.StartProduct.verify(message.start_product);
                    if (error)
                        return "start_product." + error;
                }
            }
            if (message.progress_update != null && message.hasOwnProperty("progress_update")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ProgressUpdate.verify(message.progress_update);
                    if (error)
                        return "progress_update." + error;
                }
            }
            if (message.pause_project != null && message.hasOwnProperty("pause_project")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ProjectRef.verify(message.pause_project);
                    if (error)
                        return "pause_project." + error;
                }
            }
            if (message.resume_project != null && message.hasOwnProperty("resume_project")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ProjectRef.verify(message.resume_project);
                    if (error)
                        return "resume_project." + error;
                }
            }
            if (message.list_projects != null && message.hasOwnProperty("list_projects")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ListProjects.verify(message.list_projects);
                    if (error)
                        return "list_projects." + error;
                }
            }
            if (message.projects_list != null && message.hasOwnProperty("projects_list")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ProjectsList.verify(message.projects_list);
                    if (error)
                        return "projects_list." + error;
                }
            }
            if (message.content_request != null && message.hasOwnProperty("content_request")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ContentRequest.verify(message.content_request);
                    if (error)
                        return "content_request." + error;
                }
            }
            if (message.content != null && message.hasOwnProperty("content")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ContentView.verify(message.content);
                    if (error)
                        return "content." + error;
                }
            }
            if (message.create_project != null && message.hasOwnProperty("create_project")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.CreateProject.verify(message.create_project);
                    if (error)
                        return "create_project." + error;
                }
            }
            if (message.project_created != null && message.hasOwnProperty("project_created")) {
                if (properties.payload === 1)
                    return "payload: multiple values";
                properties.payload = 1;
                {
                    let error = $root.game.ProjectCreated.verify(message.project_created);
                    if (error)
                        return "project_created." + error;
                }
            }
            return null;
        };

        /**
         * Creates an Envelope message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.Envelope
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.Envelope} Envelope
         */
        Envelope.fromObject = function fromObject(object) {
            if (object instanceof $root.game.Envelope)
                return object;
            let message = new $root.game.Envelope();
            if (object.connect_request != null) {
                if (typeof object.connect_request !== "object")
                    throw TypeError(".game.Envelope.connect_request: object expected");
                message.connect_request = $root.game.ConnectRequest.fromObject(object.connect_request);
            }
            if (object.connect_ack != null) {
                if (typeof object.connect_ack !== "object")
                    throw TypeError(".game.Envelope.connect_ack: object expected");
                message.connect_ack = $root.game.ConnectAck.fromObject(object.connect_ack);
            }
            if (object.server_snapshot != null) {
                if (typeof object.server_snapshot !== "object")
                    throw TypeError(".game.Envelope.server_snapshot: object expected");
                message.server_snapshot = $root.game.ServerSnapshot.fromObject(object.server_snapshot);
            }
            if (object.start_product != null) {
                if (typeof object.start_product !== "object")
                    throw TypeError(".game.Envelope.start_product: object expected");
                message.start_product = $root.game.StartProduct.fromObject(object.start_product);
            }
            if (object.progress_update != null) {
                if (typeof object.progress_update !== "object")
                    throw TypeError(".game.Envelope.progress_update: object expected");
                message.progress_update = $root.game.ProgressUpdate.fromObject(object.progress_update);
            }
            if (object.pause_project != null) {
                if (typeof object.pause_project !== "object")
                    throw TypeError(".game.Envelope.pause_project: object expected");
                message.pause_project = $root.game.ProjectRef.fromObject(object.pause_project);
            }
            if (object.resume_project != null) {
                if (typeof object.resume_project !== "object")
                    throw TypeError(".game.Envelope.resume_project: object expected");
                message.resume_project = $root.game.ProjectRef.fromObject(object.resume_project);
            }
            if (object.list_projects != null) {
                if (typeof object.list_projects !== "object")
                    throw TypeError(".game.Envelope.list_projects: object expected");
                message.list_projects = $root.game.ListProjects.fromObject(object.list_projects);
            }
            if (object.projects_list != null) {
                if (typeof object.projects_list !== "object")
                    throw TypeError(".game.Envelope.projects_list: object expected");
                message.projects_list = $root.game.ProjectsList.fromObject(object.projects_list);
            }
            if (object.content_request != null) {
                if (typeof object.content_request !== "object")
                    throw TypeError(".game.Envelope.content_request: object expected");
                message.content_request = $root.game.ContentRequest.fromObject(object.content_request);
            }
            if (object.content != null) {
                if (typeof object.content !== "object")
                    throw TypeError(".game.Envelope.content: object expected");
                message.content = $root.game.ContentView.fromObject(object.content);
            }
            if (object.create_project != null) {
                if (typeof object.create_project !== "object")
                    throw TypeError(".game.Envelope.create_project: object expected");
                message.create_project = $root.game.CreateProject.fromObject(object.create_project);
            }
            if (object.project_created != null) {
                if (typeof object.project_created !== "object")
                    throw TypeError(".game.Envelope.project_created: object expected");
                message.project_created = $root.game.ProjectCreated.fromObject(object.project_created);
            }
            return message;
        };

        /**
         * Creates a plain object from an Envelope message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.Envelope
         * @static
         * @param {game.Envelope} message Envelope
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Envelope.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (message.connect_request != null && message.hasOwnProperty("connect_request")) {
                object.connect_request = $root.game.ConnectRequest.toObject(message.connect_request, options);
                if (options.oneofs)
                    object.payload = "connect_request";
            }
            if (message.connect_ack != null && message.hasOwnProperty("connect_ack")) {
                object.connect_ack = $root.game.ConnectAck.toObject(message.connect_ack, options);
                if (options.oneofs)
                    object.payload = "connect_ack";
            }
            if (message.server_snapshot != null && message.hasOwnProperty("server_snapshot")) {
                object.server_snapshot = $root.game.ServerSnapshot.toObject(message.server_snapshot, options);
                if (options.oneofs)
                    object.payload = "server_snapshot";
            }
            if (message.start_product != null && message.hasOwnProperty("start_product")) {
                object.start_product = $root.game.StartProduct.toObject(message.start_product, options);
                if (options.oneofs)
                    object.payload = "start_product";
            }
            if (message.progress_update != null && message.hasOwnProperty("progress_update")) {
                object.progress_update = $root.game.ProgressUpdate.toObject(message.progress_update, options);
                if (options.oneofs)
                    object.payload = "progress_update";
            }
            if (message.pause_project != null && message.hasOwnProperty("pause_project")) {
                object.pause_project = $root.game.ProjectRef.toObject(message.pause_project, options);
                if (options.oneofs)
                    object.payload = "pause_project";
            }
            if (message.resume_project != null && message.hasOwnProperty("resume_project")) {
                object.resume_project = $root.game.ProjectRef.toObject(message.resume_project, options);
                if (options.oneofs)
                    object.payload = "resume_project";
            }
            if (message.list_projects != null && message.hasOwnProperty("list_projects")) {
                object.list_projects = $root.game.ListProjects.toObject(message.list_projects, options);
                if (options.oneofs)
                    object.payload = "list_projects";
            }
            if (message.projects_list != null && message.hasOwnProperty("projects_list")) {
                object.projects_list = $root.game.ProjectsList.toObject(message.projects_list, options);
                if (options.oneofs)
                    object.payload = "projects_list";
            }
            if (message.content_request != null && message.hasOwnProperty("content_request")) {
                object.content_request = $root.game.ContentRequest.toObject(message.content_request, options);
                if (options.oneofs)
                    object.payload = "content_request";
            }
            if (message.content != null && message.hasOwnProperty("content")) {
                object.content = $root.game.ContentView.toObject(message.content, options);
                if (options.oneofs)
                    object.payload = "content";
            }
            if (message.create_project != null && message.hasOwnProperty("create_project")) {
                object.create_project = $root.game.CreateProject.toObject(message.create_project, options);
                if (options.oneofs)
                    object.payload = "create_project";
            }
            if (message.project_created != null && message.hasOwnProperty("project_created")) {
                object.project_created = $root.game.ProjectCreated.toObject(message.project_created, options);
                if (options.oneofs)
                    object.payload = "project_created";
            }
            return object;
        };

        /**
         * Converts this Envelope to JSON.
         * @function toJSON
         * @memberof game.Envelope
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Envelope.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Envelope
         * @function getTypeUrl
         * @memberof game.Envelope
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Envelope.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.Envelope";
        };

        return Envelope;
    })();

    game.ConnectRequest = (function() {

        /**
         * Properties of a ConnectRequest.
         * @memberof game
         * @interface IConnectRequest
         * @property {string|null} [token] ConnectRequest token
         * @property {string|null} [player_id] ConnectRequest player_id
         */

        /**
         * Constructs a new ConnectRequest.
         * @memberof game
         * @classdesc Represents a ConnectRequest.
         * @implements IConnectRequest
         * @constructor
         * @param {game.IConnectRequest=} [properties] Properties to set
         */
        function ConnectRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ConnectRequest token.
         * @member {string} token
         * @memberof game.ConnectRequest
         * @instance
         */
        ConnectRequest.prototype.token = "";

        /**
         * ConnectRequest player_id.
         * @member {string} player_id
         * @memberof game.ConnectRequest
         * @instance
         */
        ConnectRequest.prototype.player_id = "";

        /**
         * Creates a new ConnectRequest instance using the specified properties.
         * @function create
         * @memberof game.ConnectRequest
         * @static
         * @param {game.IConnectRequest=} [properties] Properties to set
         * @returns {game.ConnectRequest} ConnectRequest instance
         */
        ConnectRequest.create = function create(properties) {
            return new ConnectRequest(properties);
        };

        /**
         * Encodes the specified ConnectRequest message. Does not implicitly {@link game.ConnectRequest.verify|verify} messages.
         * @function encode
         * @memberof game.ConnectRequest
         * @static
         * @param {game.IConnectRequest} message ConnectRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConnectRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.token);
            if (message.player_id != null && Object.hasOwnProperty.call(message, "player_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.player_id);
            return writer;
        };

        /**
         * Encodes the specified ConnectRequest message, length delimited. Does not implicitly {@link game.ConnectRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ConnectRequest
         * @static
         * @param {game.IConnectRequest} message ConnectRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConnectRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ConnectRequest message from the specified reader or buffer.
         * @function decode
         * @memberof game.ConnectRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ConnectRequest} ConnectRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConnectRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ConnectRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.token = reader.string();
                        break;
                    }
                case 2: {
                        message.player_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ConnectRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ConnectRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ConnectRequest} ConnectRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConnectRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ConnectRequest message.
         * @function verify
         * @memberof game.ConnectRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ConnectRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.token != null && message.hasOwnProperty("token"))
                if (!$util.isString(message.token))
                    return "token: string expected";
            if (message.player_id != null && message.hasOwnProperty("player_id"))
                if (!$util.isString(message.player_id))
                    return "player_id: string expected";
            return null;
        };

        /**
         * Creates a ConnectRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ConnectRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ConnectRequest} ConnectRequest
         */
        ConnectRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ConnectRequest)
                return object;
            let message = new $root.game.ConnectRequest();
            if (object.token != null)
                message.token = String(object.token);
            if (object.player_id != null)
                message.player_id = String(object.player_id);
            return message;
        };

        /**
         * Creates a plain object from a ConnectRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ConnectRequest
         * @static
         * @param {game.ConnectRequest} message ConnectRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ConnectRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.token = "";
                object.player_id = "";
            }
            if (message.token != null && message.hasOwnProperty("token"))
                object.token = message.token;
            if (message.player_id != null && message.hasOwnProperty("player_id"))
                object.player_id = message.player_id;
            return object;
        };

        /**
         * Converts this ConnectRequest to JSON.
         * @function toJSON
         * @memberof game.ConnectRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ConnectRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ConnectRequest
         * @function getTypeUrl
         * @memberof game.ConnectRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ConnectRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ConnectRequest";
        };

        return ConnectRequest;
    })();

    game.ConnectAck = (function() {

        /**
         * Properties of a ConnectAck.
         * @memberof game
         * @interface IConnectAck
         * @property {string|null} [session_id] ConnectAck session_id
         */

        /**
         * Constructs a new ConnectAck.
         * @memberof game
         * @classdesc Represents a ConnectAck.
         * @implements IConnectAck
         * @constructor
         * @param {game.IConnectAck=} [properties] Properties to set
         */
        function ConnectAck(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ConnectAck session_id.
         * @member {string} session_id
         * @memberof game.ConnectAck
         * @instance
         */
        ConnectAck.prototype.session_id = "";

        /**
         * Creates a new ConnectAck instance using the specified properties.
         * @function create
         * @memberof game.ConnectAck
         * @static
         * @param {game.IConnectAck=} [properties] Properties to set
         * @returns {game.ConnectAck} ConnectAck instance
         */
        ConnectAck.create = function create(properties) {
            return new ConnectAck(properties);
        };

        /**
         * Encodes the specified ConnectAck message. Does not implicitly {@link game.ConnectAck.verify|verify} messages.
         * @function encode
         * @memberof game.ConnectAck
         * @static
         * @param {game.IConnectAck} message ConnectAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConnectAck.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.session_id != null && Object.hasOwnProperty.call(message, "session_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.session_id);
            return writer;
        };

        /**
         * Encodes the specified ConnectAck message, length delimited. Does not implicitly {@link game.ConnectAck.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ConnectAck
         * @static
         * @param {game.IConnectAck} message ConnectAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConnectAck.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ConnectAck message from the specified reader or buffer.
         * @function decode
         * @memberof game.ConnectAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ConnectAck} ConnectAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConnectAck.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ConnectAck();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.session_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ConnectAck message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ConnectAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ConnectAck} ConnectAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConnectAck.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ConnectAck message.
         * @function verify
         * @memberof game.ConnectAck
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ConnectAck.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.session_id != null && message.hasOwnProperty("session_id"))
                if (!$util.isString(message.session_id))
                    return "session_id: string expected";
            return null;
        };

        /**
         * Creates a ConnectAck message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ConnectAck
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ConnectAck} ConnectAck
         */
        ConnectAck.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ConnectAck)
                return object;
            let message = new $root.game.ConnectAck();
            if (object.session_id != null)
                message.session_id = String(object.session_id);
            return message;
        };

        /**
         * Creates a plain object from a ConnectAck message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ConnectAck
         * @static
         * @param {game.ConnectAck} message ConnectAck
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ConnectAck.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults)
                object.session_id = "";
            if (message.session_id != null && message.hasOwnProperty("session_id"))
                object.session_id = message.session_id;
            return object;
        };

        /**
         * Converts this ConnectAck to JSON.
         * @function toJSON
         * @memberof game.ConnectAck
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ConnectAck.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ConnectAck
         * @function getTypeUrl
         * @memberof game.ConnectAck
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ConnectAck.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ConnectAck";
        };

        return ConnectAck;
    })();

    game.ServerSnapshot = (function() {

        /**
         * Properties of a ServerSnapshot.
         * @memberof game
         * @interface IServerSnapshot
         * @property {number|Long|null} [tick] ServerSnapshot tick
         * @property {game.IProduct|null} [product] ServerSnapshot product
         * @property {game.IPlayerView|null} [player] ServerSnapshot player
         * @property {Array.<game.IProjectSummary>|null} [projects] ServerSnapshot projects
         * @property {game.IContentView|null} [content] ServerSnapshot content
         */

        /**
         * Constructs a new ServerSnapshot.
         * @memberof game
         * @classdesc Represents a ServerSnapshot.
         * @implements IServerSnapshot
         * @constructor
         * @param {game.IServerSnapshot=} [properties] Properties to set
         */
        function ServerSnapshot(properties) {
            this.projects = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ServerSnapshot tick.
         * @member {number|Long} tick
         * @memberof game.ServerSnapshot
         * @instance
         */
        ServerSnapshot.prototype.tick = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ServerSnapshot product.
         * @member {game.IProduct|null|undefined} product
         * @memberof game.ServerSnapshot
         * @instance
         */
        ServerSnapshot.prototype.product = null;

        /**
         * ServerSnapshot player.
         * @member {game.IPlayerView|null|undefined} player
         * @memberof game.ServerSnapshot
         * @instance
         */
        ServerSnapshot.prototype.player = null;

        /**
         * ServerSnapshot projects.
         * @member {Array.<game.IProjectSummary>} projects
         * @memberof game.ServerSnapshot
         * @instance
         */
        ServerSnapshot.prototype.projects = $util.emptyArray;

        /**
         * ServerSnapshot content.
         * @member {game.IContentView|null|undefined} content
         * @memberof game.ServerSnapshot
         * @instance
         */
        ServerSnapshot.prototype.content = null;

        /**
         * Creates a new ServerSnapshot instance using the specified properties.
         * @function create
         * @memberof game.ServerSnapshot
         * @static
         * @param {game.IServerSnapshot=} [properties] Properties to set
         * @returns {game.ServerSnapshot} ServerSnapshot instance
         */
        ServerSnapshot.create = function create(properties) {
            return new ServerSnapshot(properties);
        };

        /**
         * Encodes the specified ServerSnapshot message. Does not implicitly {@link game.ServerSnapshot.verify|verify} messages.
         * @function encode
         * @memberof game.ServerSnapshot
         * @static
         * @param {game.IServerSnapshot} message ServerSnapshot message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ServerSnapshot.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.tick != null && Object.hasOwnProperty.call(message, "tick"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.tick);
            if (message.product != null && Object.hasOwnProperty.call(message, "product"))
                $root.game.Product.encode(message.product, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.player != null && Object.hasOwnProperty.call(message, "player"))
                $root.game.PlayerView.encode(message.player, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.projects != null && message.projects.length)
                for (let i = 0; i < message.projects.length; ++i)
                    $root.game.ProjectSummary.encode(message.projects[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                $root.game.ContentView.encode(message.content, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ServerSnapshot message, length delimited. Does not implicitly {@link game.ServerSnapshot.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ServerSnapshot
         * @static
         * @param {game.IServerSnapshot} message ServerSnapshot message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ServerSnapshot.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ServerSnapshot message from the specified reader or buffer.
         * @function decode
         * @memberof game.ServerSnapshot
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ServerSnapshot} ServerSnapshot
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ServerSnapshot.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ServerSnapshot();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.tick = reader.int64();
                        break;
                    }
                case 2: {
                        message.product = $root.game.Product.decode(reader, reader.uint32());
                        break;
                    }
                case 3: {
                        message.player = $root.game.PlayerView.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        if (!(message.projects && message.projects.length))
                            message.projects = [];
                        message.projects.push($root.game.ProjectSummary.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        message.content = $root.game.ContentView.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ServerSnapshot message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ServerSnapshot
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ServerSnapshot} ServerSnapshot
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ServerSnapshot.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ServerSnapshot message.
         * @function verify
         * @memberof game.ServerSnapshot
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ServerSnapshot.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.tick != null && message.hasOwnProperty("tick"))
                if (!$util.isInteger(message.tick) && !(message.tick && $util.isInteger(message.tick.low) && $util.isInteger(message.tick.high)))
                    return "tick: integer|Long expected";
            if (message.product != null && message.hasOwnProperty("product")) {
                let error = $root.game.Product.verify(message.product);
                if (error)
                    return "product." + error;
            }
            if (message.player != null && message.hasOwnProperty("player")) {
                let error = $root.game.PlayerView.verify(message.player);
                if (error)
                    return "player." + error;
            }
            if (message.projects != null && message.hasOwnProperty("projects")) {
                if (!Array.isArray(message.projects))
                    return "projects: array expected";
                for (let i = 0; i < message.projects.length; ++i) {
                    let error = $root.game.ProjectSummary.verify(message.projects[i]);
                    if (error)
                        return "projects." + error;
                }
            }
            if (message.content != null && message.hasOwnProperty("content")) {
                let error = $root.game.ContentView.verify(message.content);
                if (error)
                    return "content." + error;
            }
            return null;
        };

        /**
         * Creates a ServerSnapshot message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ServerSnapshot
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ServerSnapshot} ServerSnapshot
         */
        ServerSnapshot.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ServerSnapshot)
                return object;
            let message = new $root.game.ServerSnapshot();
            if (object.tick != null)
                if ($util.Long)
                    (message.tick = $util.Long.fromValue(object.tick)).unsigned = false;
                else if (typeof object.tick === "string")
                    message.tick = parseInt(object.tick, 10);
                else if (typeof object.tick === "number")
                    message.tick = object.tick;
                else if (typeof object.tick === "object")
                    message.tick = new $util.LongBits(object.tick.low >>> 0, object.tick.high >>> 0).toNumber();
            if (object.product != null) {
                if (typeof object.product !== "object")
                    throw TypeError(".game.ServerSnapshot.product: object expected");
                message.product = $root.game.Product.fromObject(object.product);
            }
            if (object.player != null) {
                if (typeof object.player !== "object")
                    throw TypeError(".game.ServerSnapshot.player: object expected");
                message.player = $root.game.PlayerView.fromObject(object.player);
            }
            if (object.projects) {
                if (!Array.isArray(object.projects))
                    throw TypeError(".game.ServerSnapshot.projects: array expected");
                message.projects = [];
                for (let i = 0; i < object.projects.length; ++i) {
                    if (typeof object.projects[i] !== "object")
                        throw TypeError(".game.ServerSnapshot.projects: object expected");
                    message.projects[i] = $root.game.ProjectSummary.fromObject(object.projects[i]);
                }
            }
            if (object.content != null) {
                if (typeof object.content !== "object")
                    throw TypeError(".game.ServerSnapshot.content: object expected");
                message.content = $root.game.ContentView.fromObject(object.content);
            }
            return message;
        };

        /**
         * Creates a plain object from a ServerSnapshot message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ServerSnapshot
         * @static
         * @param {game.ServerSnapshot} message ServerSnapshot
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ServerSnapshot.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults)
                object.projects = [];
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.tick = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.tick = options.longs === String ? "0" : 0;
                object.product = null;
                object.player = null;
                object.content = null;
            }
            if (message.tick != null && message.hasOwnProperty("tick"))
                if (typeof message.tick === "number")
                    object.tick = options.longs === String ? String(message.tick) : message.tick;
                else
                    object.tick = options.longs === String ? $util.Long.prototype.toString.call(message.tick) : options.longs === Number ? new $util.LongBits(message.tick.low >>> 0, message.tick.high >>> 0).toNumber() : message.tick;
            if (message.product != null && message.hasOwnProperty("product"))
                object.product = $root.game.Product.toObject(message.product, options);
            if (message.player != null && message.hasOwnProperty("player"))
                object.player = $root.game.PlayerView.toObject(message.player, options);
            if (message.projects && message.projects.length) {
                object.projects = [];
                for (let j = 0; j < message.projects.length; ++j)
                    object.projects[j] = $root.game.ProjectSummary.toObject(message.projects[j], options);
            }
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = $root.game.ContentView.toObject(message.content, options);
            return object;
        };

        /**
         * Converts this ServerSnapshot to JSON.
         * @function toJSON
         * @memberof game.ServerSnapshot
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ServerSnapshot.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ServerSnapshot
         * @function getTypeUrl
         * @memberof game.ServerSnapshot
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ServerSnapshot.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ServerSnapshot";
        };

        return ServerSnapshot;
    })();

    game.StartProduct = (function() {

        /**
         * Properties of a StartProduct.
         * @memberof game
         * @interface IStartProduct
         * @property {string|null} [name] StartProduct name
         * @property {Array.<string>|null} [technologies] StartProduct technologies
         */

        /**
         * Constructs a new StartProduct.
         * @memberof game
         * @classdesc Represents a StartProduct.
         * @implements IStartProduct
         * @constructor
         * @param {game.IStartProduct=} [properties] Properties to set
         */
        function StartProduct(properties) {
            this.technologies = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * StartProduct name.
         * @member {string} name
         * @memberof game.StartProduct
         * @instance
         */
        StartProduct.prototype.name = "";

        /**
         * StartProduct technologies.
         * @member {Array.<string>} technologies
         * @memberof game.StartProduct
         * @instance
         */
        StartProduct.prototype.technologies = $util.emptyArray;

        /**
         * Creates a new StartProduct instance using the specified properties.
         * @function create
         * @memberof game.StartProduct
         * @static
         * @param {game.IStartProduct=} [properties] Properties to set
         * @returns {game.StartProduct} StartProduct instance
         */
        StartProduct.create = function create(properties) {
            return new StartProduct(properties);
        };

        /**
         * Encodes the specified StartProduct message. Does not implicitly {@link game.StartProduct.verify|verify} messages.
         * @function encode
         * @memberof game.StartProduct
         * @static
         * @param {game.IStartProduct} message StartProduct message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        StartProduct.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.technologies != null && message.technologies.length)
                for (let i = 0; i < message.technologies.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.technologies[i]);
            return writer;
        };

        /**
         * Encodes the specified StartProduct message, length delimited. Does not implicitly {@link game.StartProduct.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.StartProduct
         * @static
         * @param {game.IStartProduct} message StartProduct message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        StartProduct.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a StartProduct message from the specified reader or buffer.
         * @function decode
         * @memberof game.StartProduct
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.StartProduct} StartProduct
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        StartProduct.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.StartProduct();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        if (!(message.technologies && message.technologies.length))
                            message.technologies = [];
                        message.technologies.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a StartProduct message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.StartProduct
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.StartProduct} StartProduct
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        StartProduct.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a StartProduct message.
         * @function verify
         * @memberof game.StartProduct
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        StartProduct.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.technologies != null && message.hasOwnProperty("technologies")) {
                if (!Array.isArray(message.technologies))
                    return "technologies: array expected";
                for (let i = 0; i < message.technologies.length; ++i)
                    if (!$util.isString(message.technologies[i]))
                        return "technologies: string[] expected";
            }
            return null;
        };

        /**
         * Creates a StartProduct message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.StartProduct
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.StartProduct} StartProduct
         */
        StartProduct.fromObject = function fromObject(object) {
            if (object instanceof $root.game.StartProduct)
                return object;
            let message = new $root.game.StartProduct();
            if (object.name != null)
                message.name = String(object.name);
            if (object.technologies) {
                if (!Array.isArray(object.technologies))
                    throw TypeError(".game.StartProduct.technologies: array expected");
                message.technologies = [];
                for (let i = 0; i < object.technologies.length; ++i)
                    message.technologies[i] = String(object.technologies[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a StartProduct message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.StartProduct
         * @static
         * @param {game.StartProduct} message StartProduct
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        StartProduct.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults)
                object.technologies = [];
            if (options.defaults)
                object.name = "";
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.technologies && message.technologies.length) {
                object.technologies = [];
                for (let j = 0; j < message.technologies.length; ++j)
                    object.technologies[j] = message.technologies[j];
            }
            return object;
        };

        /**
         * Converts this StartProduct to JSON.
         * @function toJSON
         * @memberof game.StartProduct
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        StartProduct.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for StartProduct
         * @function getTypeUrl
         * @memberof game.StartProduct
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        StartProduct.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.StartProduct";
        };

        return StartProduct;
    })();

    game.ProgressUpdate = (function() {

        /**
         * Properties of a ProgressUpdate.
         * @memberof game
         * @interface IProgressUpdate
         * @property {string|null} [name] ProgressUpdate name
         * @property {number|null} [progress_percent] ProgressUpdate progress_percent
         * @property {string|null} [project_id] ProgressUpdate project_id
         */

        /**
         * Constructs a new ProgressUpdate.
         * @memberof game
         * @classdesc Represents a ProgressUpdate.
         * @implements IProgressUpdate
         * @constructor
         * @param {game.IProgressUpdate=} [properties] Properties to set
         */
        function ProgressUpdate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProgressUpdate name.
         * @member {string} name
         * @memberof game.ProgressUpdate
         * @instance
         */
        ProgressUpdate.prototype.name = "";

        /**
         * ProgressUpdate progress_percent.
         * @member {number} progress_percent
         * @memberof game.ProgressUpdate
         * @instance
         */
        ProgressUpdate.prototype.progress_percent = 0;

        /**
         * ProgressUpdate project_id.
         * @member {string} project_id
         * @memberof game.ProgressUpdate
         * @instance
         */
        ProgressUpdate.prototype.project_id = "";

        /**
         * Creates a new ProgressUpdate instance using the specified properties.
         * @function create
         * @memberof game.ProgressUpdate
         * @static
         * @param {game.IProgressUpdate=} [properties] Properties to set
         * @returns {game.ProgressUpdate} ProgressUpdate instance
         */
        ProgressUpdate.create = function create(properties) {
            return new ProgressUpdate(properties);
        };

        /**
         * Encodes the specified ProgressUpdate message. Does not implicitly {@link game.ProgressUpdate.verify|verify} messages.
         * @function encode
         * @memberof game.ProgressUpdate
         * @static
         * @param {game.IProgressUpdate} message ProgressUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProgressUpdate.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.progress_percent != null && Object.hasOwnProperty.call(message, "progress_percent"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.progress_percent);
            if (message.project_id != null && Object.hasOwnProperty.call(message, "project_id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.project_id);
            return writer;
        };

        /**
         * Encodes the specified ProgressUpdate message, length delimited. Does not implicitly {@link game.ProgressUpdate.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ProgressUpdate
         * @static
         * @param {game.IProgressUpdate} message ProgressUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProgressUpdate.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProgressUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof game.ProgressUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ProgressUpdate} ProgressUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProgressUpdate.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ProgressUpdate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.progress_percent = reader.int32();
                        break;
                    }
                case 3: {
                        message.project_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProgressUpdate message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ProgressUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ProgressUpdate} ProgressUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProgressUpdate.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProgressUpdate message.
         * @function verify
         * @memberof game.ProgressUpdate
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProgressUpdate.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.progress_percent != null && message.hasOwnProperty("progress_percent"))
                if (!$util.isInteger(message.progress_percent))
                    return "progress_percent: integer expected";
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                if (!$util.isString(message.project_id))
                    return "project_id: string expected";
            return null;
        };

        /**
         * Creates a ProgressUpdate message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ProgressUpdate
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ProgressUpdate} ProgressUpdate
         */
        ProgressUpdate.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ProgressUpdate)
                return object;
            let message = new $root.game.ProgressUpdate();
            if (object.name != null)
                message.name = String(object.name);
            if (object.progress_percent != null)
                message.progress_percent = object.progress_percent | 0;
            if (object.project_id != null)
                message.project_id = String(object.project_id);
            return message;
        };

        /**
         * Creates a plain object from a ProgressUpdate message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ProgressUpdate
         * @static
         * @param {game.ProgressUpdate} message ProgressUpdate
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProgressUpdate.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.name = "";
                object.progress_percent = 0;
                object.project_id = "";
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.progress_percent != null && message.hasOwnProperty("progress_percent"))
                object.progress_percent = message.progress_percent;
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                object.project_id = message.project_id;
            return object;
        };

        /**
         * Converts this ProgressUpdate to JSON.
         * @function toJSON
         * @memberof game.ProgressUpdate
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProgressUpdate.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProgressUpdate
         * @function getTypeUrl
         * @memberof game.ProgressUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProgressUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ProgressUpdate";
        };

        return ProgressUpdate;
    })();

    game.Product = (function() {

        /**
         * Properties of a Product.
         * @memberof game
         * @interface IProduct
         * @property {string|null} [name] Product name
         * @property {Array.<string>|null} [technologies] Product technologies
         * @property {number|null} [progress_percent] Product progress_percent
         */

        /**
         * Constructs a new Product.
         * @memberof game
         * @classdesc Represents a Product.
         * @implements IProduct
         * @constructor
         * @param {game.IProduct=} [properties] Properties to set
         */
        function Product(properties) {
            this.technologies = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Product name.
         * @member {string} name
         * @memberof game.Product
         * @instance
         */
        Product.prototype.name = "";

        /**
         * Product technologies.
         * @member {Array.<string>} technologies
         * @memberof game.Product
         * @instance
         */
        Product.prototype.technologies = $util.emptyArray;

        /**
         * Product progress_percent.
         * @member {number} progress_percent
         * @memberof game.Product
         * @instance
         */
        Product.prototype.progress_percent = 0;

        /**
         * Creates a new Product instance using the specified properties.
         * @function create
         * @memberof game.Product
         * @static
         * @param {game.IProduct=} [properties] Properties to set
         * @returns {game.Product} Product instance
         */
        Product.create = function create(properties) {
            return new Product(properties);
        };

        /**
         * Encodes the specified Product message. Does not implicitly {@link game.Product.verify|verify} messages.
         * @function encode
         * @memberof game.Product
         * @static
         * @param {game.IProduct} message Product message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Product.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.technologies != null && message.technologies.length)
                for (let i = 0; i < message.technologies.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.technologies[i]);
            if (message.progress_percent != null && Object.hasOwnProperty.call(message, "progress_percent"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.progress_percent);
            return writer;
        };

        /**
         * Encodes the specified Product message, length delimited. Does not implicitly {@link game.Product.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.Product
         * @static
         * @param {game.IProduct} message Product message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Product.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Product message from the specified reader or buffer.
         * @function decode
         * @memberof game.Product
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.Product} Product
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Product.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.Product();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        if (!(message.technologies && message.technologies.length))
                            message.technologies = [];
                        message.technologies.push(reader.string());
                        break;
                    }
                case 3: {
                        message.progress_percent = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Product message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.Product
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.Product} Product
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Product.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Product message.
         * @function verify
         * @memberof game.Product
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Product.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.technologies != null && message.hasOwnProperty("technologies")) {
                if (!Array.isArray(message.technologies))
                    return "technologies: array expected";
                for (let i = 0; i < message.technologies.length; ++i)
                    if (!$util.isString(message.technologies[i]))
                        return "technologies: string[] expected";
            }
            if (message.progress_percent != null && message.hasOwnProperty("progress_percent"))
                if (!$util.isInteger(message.progress_percent))
                    return "progress_percent: integer expected";
            return null;
        };

        /**
         * Creates a Product message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.Product
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.Product} Product
         */
        Product.fromObject = function fromObject(object) {
            if (object instanceof $root.game.Product)
                return object;
            let message = new $root.game.Product();
            if (object.name != null)
                message.name = String(object.name);
            if (object.technologies) {
                if (!Array.isArray(object.technologies))
                    throw TypeError(".game.Product.technologies: array expected");
                message.technologies = [];
                for (let i = 0; i < object.technologies.length; ++i)
                    message.technologies[i] = String(object.technologies[i]);
            }
            if (object.progress_percent != null)
                message.progress_percent = object.progress_percent | 0;
            return message;
        };

        /**
         * Creates a plain object from a Product message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.Product
         * @static
         * @param {game.Product} message Product
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Product.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults)
                object.technologies = [];
            if (options.defaults) {
                object.name = "";
                object.progress_percent = 0;
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.technologies && message.technologies.length) {
                object.technologies = [];
                for (let j = 0; j < message.technologies.length; ++j)
                    object.technologies[j] = message.technologies[j];
            }
            if (message.progress_percent != null && message.hasOwnProperty("progress_percent"))
                object.progress_percent = message.progress_percent;
            return object;
        };

        /**
         * Converts this Product to JSON.
         * @function toJSON
         * @memberof game.Product
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Product.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Product
         * @function getTypeUrl
         * @memberof game.Product
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Product.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.Product";
        };

        return Product;
    })();

    game.PlayerView = (function() {

        /**
         * Properties of a PlayerView.
         * @memberof game
         * @interface IPlayerView
         * @property {string|null} [id] PlayerView id
         * @property {Object.<string,game.ISkillVO>|null} [skills] PlayerView skills
         * @property {Array.<string>|null} [perks] PlayerView perks
         */

        /**
         * Constructs a new PlayerView.
         * @memberof game
         * @classdesc Represents a PlayerView.
         * @implements IPlayerView
         * @constructor
         * @param {game.IPlayerView=} [properties] Properties to set
         */
        function PlayerView(properties) {
            this.skills = {};
            this.perks = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerView id.
         * @member {string} id
         * @memberof game.PlayerView
         * @instance
         */
        PlayerView.prototype.id = "";

        /**
         * PlayerView skills.
         * @member {Object.<string,game.ISkillVO>} skills
         * @memberof game.PlayerView
         * @instance
         */
        PlayerView.prototype.skills = $util.emptyObject;

        /**
         * PlayerView perks.
         * @member {Array.<string>} perks
         * @memberof game.PlayerView
         * @instance
         */
        PlayerView.prototype.perks = $util.emptyArray;

        /**
         * Creates a new PlayerView instance using the specified properties.
         * @function create
         * @memberof game.PlayerView
         * @static
         * @param {game.IPlayerView=} [properties] Properties to set
         * @returns {game.PlayerView} PlayerView instance
         */
        PlayerView.create = function create(properties) {
            return new PlayerView(properties);
        };

        /**
         * Encodes the specified PlayerView message. Does not implicitly {@link game.PlayerView.verify|verify} messages.
         * @function encode
         * @memberof game.PlayerView
         * @static
         * @param {game.IPlayerView} message PlayerView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerView.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.skills != null && Object.hasOwnProperty.call(message, "skills"))
                for (let keys = Object.keys(message.skills), i = 0; i < keys.length; ++i) {
                    writer.uint32(/* id 2, wireType 2 =*/18).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]);
                    $root.game.SkillVO.encode(message.skills[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim().ldelim();
                }
            if (message.perks != null && message.perks.length)
                for (let i = 0; i < message.perks.length; ++i)
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.perks[i]);
            return writer;
        };

        /**
         * Encodes the specified PlayerView message, length delimited. Does not implicitly {@link game.PlayerView.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.PlayerView
         * @static
         * @param {game.IPlayerView} message PlayerView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerView.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlayerView message from the specified reader or buffer.
         * @function decode
         * @memberof game.PlayerView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.PlayerView} PlayerView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerView.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.PlayerView(), key, value;
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        if (message.skills === $util.emptyObject)
                            message.skills = {};
                        let end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = null;
                        while (reader.pos < end2) {
                            let tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = $root.game.SkillVO.decode(reader, reader.uint32());
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.skills[key] = value;
                        break;
                    }
                case 3: {
                        if (!(message.perks && message.perks.length))
                            message.perks = [];
                        message.perks.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlayerView message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.PlayerView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.PlayerView} PlayerView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerView.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerView message.
         * @function verify
         * @memberof game.PlayerView
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerView.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.skills != null && message.hasOwnProperty("skills")) {
                if (!$util.isObject(message.skills))
                    return "skills: object expected";
                let key = Object.keys(message.skills);
                for (let i = 0; i < key.length; ++i) {
                    let error = $root.game.SkillVO.verify(message.skills[key[i]]);
                    if (error)
                        return "skills." + error;
                }
            }
            if (message.perks != null && message.hasOwnProperty("perks")) {
                if (!Array.isArray(message.perks))
                    return "perks: array expected";
                for (let i = 0; i < message.perks.length; ++i)
                    if (!$util.isString(message.perks[i]))
                        return "perks: string[] expected";
            }
            return null;
        };

        /**
         * Creates a PlayerView message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.PlayerView
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.PlayerView} PlayerView
         */
        PlayerView.fromObject = function fromObject(object) {
            if (object instanceof $root.game.PlayerView)
                return object;
            let message = new $root.game.PlayerView();
            if (object.id != null)
                message.id = String(object.id);
            if (object.skills) {
                if (typeof object.skills !== "object")
                    throw TypeError(".game.PlayerView.skills: object expected");
                message.skills = {};
                for (let keys = Object.keys(object.skills), i = 0; i < keys.length; ++i) {
                    if (typeof object.skills[keys[i]] !== "object")
                        throw TypeError(".game.PlayerView.skills: object expected");
                    message.skills[keys[i]] = $root.game.SkillVO.fromObject(object.skills[keys[i]]);
                }
            }
            if (object.perks) {
                if (!Array.isArray(object.perks))
                    throw TypeError(".game.PlayerView.perks: array expected");
                message.perks = [];
                for (let i = 0; i < object.perks.length; ++i)
                    message.perks[i] = String(object.perks[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a PlayerView message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.PlayerView
         * @static
         * @param {game.PlayerView} message PlayerView
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerView.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults)
                object.perks = [];
            if (options.objects || options.defaults)
                object.skills = {};
            if (options.defaults)
                object.id = "";
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            let keys2;
            if (message.skills && (keys2 = Object.keys(message.skills)).length) {
                object.skills = {};
                for (let j = 0; j < keys2.length; ++j)
                    object.skills[keys2[j]] = $root.game.SkillVO.toObject(message.skills[keys2[j]], options);
            }
            if (message.perks && message.perks.length) {
                object.perks = [];
                for (let j = 0; j < message.perks.length; ++j)
                    object.perks[j] = message.perks[j];
            }
            return object;
        };

        /**
         * Converts this PlayerView to JSON.
         * @function toJSON
         * @memberof game.PlayerView
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerView.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlayerView
         * @function getTypeUrl
         * @memberof game.PlayerView
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlayerView.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.PlayerView";
        };

        return PlayerView;
    })();

    game.SkillVO = (function() {

        /**
         * Properties of a SkillVO.
         * @memberof game
         * @interface ISkillVO
         * @property {number|null} [level] SkillVO level
         * @property {number|null} [xp] SkillVO xp
         */

        /**
         * Constructs a new SkillVO.
         * @memberof game
         * @classdesc Represents a SkillVO.
         * @implements ISkillVO
         * @constructor
         * @param {game.ISkillVO=} [properties] Properties to set
         */
        function SkillVO(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SkillVO level.
         * @member {number} level
         * @memberof game.SkillVO
         * @instance
         */
        SkillVO.prototype.level = 0;

        /**
         * SkillVO xp.
         * @member {number} xp
         * @memberof game.SkillVO
         * @instance
         */
        SkillVO.prototype.xp = 0;

        /**
         * Creates a new SkillVO instance using the specified properties.
         * @function create
         * @memberof game.SkillVO
         * @static
         * @param {game.ISkillVO=} [properties] Properties to set
         * @returns {game.SkillVO} SkillVO instance
         */
        SkillVO.create = function create(properties) {
            return new SkillVO(properties);
        };

        /**
         * Encodes the specified SkillVO message. Does not implicitly {@link game.SkillVO.verify|verify} messages.
         * @function encode
         * @memberof game.SkillVO
         * @static
         * @param {game.ISkillVO} message SkillVO message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SkillVO.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.level != null && Object.hasOwnProperty.call(message, "level"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.level);
            if (message.xp != null && Object.hasOwnProperty.call(message, "xp"))
                writer.uint32(/* id 2, wireType 1 =*/17).double(message.xp);
            return writer;
        };

        /**
         * Encodes the specified SkillVO message, length delimited. Does not implicitly {@link game.SkillVO.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.SkillVO
         * @static
         * @param {game.ISkillVO} message SkillVO message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SkillVO.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SkillVO message from the specified reader or buffer.
         * @function decode
         * @memberof game.SkillVO
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.SkillVO} SkillVO
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SkillVO.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.SkillVO();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.level = reader.int32();
                        break;
                    }
                case 2: {
                        message.xp = reader.double();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SkillVO message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.SkillVO
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.SkillVO} SkillVO
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SkillVO.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SkillVO message.
         * @function verify
         * @memberof game.SkillVO
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SkillVO.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.level != null && message.hasOwnProperty("level"))
                if (!$util.isInteger(message.level))
                    return "level: integer expected";
            if (message.xp != null && message.hasOwnProperty("xp"))
                if (typeof message.xp !== "number")
                    return "xp: number expected";
            return null;
        };

        /**
         * Creates a SkillVO message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.SkillVO
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.SkillVO} SkillVO
         */
        SkillVO.fromObject = function fromObject(object) {
            if (object instanceof $root.game.SkillVO)
                return object;
            let message = new $root.game.SkillVO();
            if (object.level != null)
                message.level = object.level | 0;
            if (object.xp != null)
                message.xp = Number(object.xp);
            return message;
        };

        /**
         * Creates a plain object from a SkillVO message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.SkillVO
         * @static
         * @param {game.SkillVO} message SkillVO
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SkillVO.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.level = 0;
                object.xp = 0;
            }
            if (message.level != null && message.hasOwnProperty("level"))
                object.level = message.level;
            if (message.xp != null && message.hasOwnProperty("xp"))
                object.xp = options.json && !isFinite(message.xp) ? String(message.xp) : message.xp;
            return object;
        };

        /**
         * Converts this SkillVO to JSON.
         * @function toJSON
         * @memberof game.SkillVO
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SkillVO.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SkillVO
         * @function getTypeUrl
         * @memberof game.SkillVO
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SkillVO.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.SkillVO";
        };

        return SkillVO;
    })();

    game.ProjectRef = (function() {

        /**
         * Properties of a ProjectRef.
         * @memberof game
         * @interface IProjectRef
         * @property {string|null} [id] ProjectRef id
         */

        /**
         * Constructs a new ProjectRef.
         * @memberof game
         * @classdesc Represents a ProjectRef.
         * @implements IProjectRef
         * @constructor
         * @param {game.IProjectRef=} [properties] Properties to set
         */
        function ProjectRef(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectRef id.
         * @member {string} id
         * @memberof game.ProjectRef
         * @instance
         */
        ProjectRef.prototype.id = "";

        /**
         * Creates a new ProjectRef instance using the specified properties.
         * @function create
         * @memberof game.ProjectRef
         * @static
         * @param {game.IProjectRef=} [properties] Properties to set
         * @returns {game.ProjectRef} ProjectRef instance
         */
        ProjectRef.create = function create(properties) {
            return new ProjectRef(properties);
        };

        /**
         * Encodes the specified ProjectRef message. Does not implicitly {@link game.ProjectRef.verify|verify} messages.
         * @function encode
         * @memberof game.ProjectRef
         * @static
         * @param {game.IProjectRef} message ProjectRef message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectRef.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            return writer;
        };

        /**
         * Encodes the specified ProjectRef message, length delimited. Does not implicitly {@link game.ProjectRef.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ProjectRef
         * @static
         * @param {game.IProjectRef} message ProjectRef message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectRef.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectRef message from the specified reader or buffer.
         * @function decode
         * @memberof game.ProjectRef
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ProjectRef} ProjectRef
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectRef.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ProjectRef();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectRef message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ProjectRef
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ProjectRef} ProjectRef
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectRef.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectRef message.
         * @function verify
         * @memberof game.ProjectRef
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectRef.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            return null;
        };

        /**
         * Creates a ProjectRef message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ProjectRef
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ProjectRef} ProjectRef
         */
        ProjectRef.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ProjectRef)
                return object;
            let message = new $root.game.ProjectRef();
            if (object.id != null)
                message.id = String(object.id);
            return message;
        };

        /**
         * Creates a plain object from a ProjectRef message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ProjectRef
         * @static
         * @param {game.ProjectRef} message ProjectRef
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectRef.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults)
                object.id = "";
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            return object;
        };

        /**
         * Converts this ProjectRef to JSON.
         * @function toJSON
         * @memberof game.ProjectRef
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectRef.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectRef
         * @function getTypeUrl
         * @memberof game.ProjectRef
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectRef.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ProjectRef";
        };

        return ProjectRef;
    })();

    game.ListProjects = (function() {

        /**
         * Properties of a ListProjects.
         * @memberof game
         * @interface IListProjects
         */

        /**
         * Constructs a new ListProjects.
         * @memberof game
         * @classdesc Represents a ListProjects.
         * @implements IListProjects
         * @constructor
         * @param {game.IListProjects=} [properties] Properties to set
         */
        function ListProjects(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new ListProjects instance using the specified properties.
         * @function create
         * @memberof game.ListProjects
         * @static
         * @param {game.IListProjects=} [properties] Properties to set
         * @returns {game.ListProjects} ListProjects instance
         */
        ListProjects.create = function create(properties) {
            return new ListProjects(properties);
        };

        /**
         * Encodes the specified ListProjects message. Does not implicitly {@link game.ListProjects.verify|verify} messages.
         * @function encode
         * @memberof game.ListProjects
         * @static
         * @param {game.IListProjects} message ListProjects message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListProjects.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified ListProjects message, length delimited. Does not implicitly {@link game.ListProjects.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ListProjects
         * @static
         * @param {game.IListProjects} message ListProjects message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListProjects.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ListProjects message from the specified reader or buffer.
         * @function decode
         * @memberof game.ListProjects
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ListProjects} ListProjects
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListProjects.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ListProjects();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ListProjects message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ListProjects
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ListProjects} ListProjects
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListProjects.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ListProjects message.
         * @function verify
         * @memberof game.ListProjects
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ListProjects.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a ListProjects message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ListProjects
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ListProjects} ListProjects
         */
        ListProjects.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ListProjects)
                return object;
            return new $root.game.ListProjects();
        };

        /**
         * Creates a plain object from a ListProjects message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ListProjects
         * @static
         * @param {game.ListProjects} message ListProjects
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ListProjects.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this ListProjects to JSON.
         * @function toJSON
         * @memberof game.ListProjects
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ListProjects.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ListProjects
         * @function getTypeUrl
         * @memberof game.ListProjects
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ListProjects.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ListProjects";
        };

        return ListProjects;
    })();

    game.ProjectsList = (function() {

        /**
         * Properties of a ProjectsList.
         * @memberof game
         * @interface IProjectsList
         * @property {Array.<game.IProjectSummary>|null} [items] ProjectsList items
         */

        /**
         * Constructs a new ProjectsList.
         * @memberof game
         * @classdesc Represents a ProjectsList.
         * @implements IProjectsList
         * @constructor
         * @param {game.IProjectsList=} [properties] Properties to set
         */
        function ProjectsList(properties) {
            this.items = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectsList items.
         * @member {Array.<game.IProjectSummary>} items
         * @memberof game.ProjectsList
         * @instance
         */
        ProjectsList.prototype.items = $util.emptyArray;

        /**
         * Creates a new ProjectsList instance using the specified properties.
         * @function create
         * @memberof game.ProjectsList
         * @static
         * @param {game.IProjectsList=} [properties] Properties to set
         * @returns {game.ProjectsList} ProjectsList instance
         */
        ProjectsList.create = function create(properties) {
            return new ProjectsList(properties);
        };

        /**
         * Encodes the specified ProjectsList message. Does not implicitly {@link game.ProjectsList.verify|verify} messages.
         * @function encode
         * @memberof game.ProjectsList
         * @static
         * @param {game.IProjectsList} message ProjectsList message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectsList.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.items != null && message.items.length)
                for (let i = 0; i < message.items.length; ++i)
                    $root.game.ProjectSummary.encode(message.items[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ProjectsList message, length delimited. Does not implicitly {@link game.ProjectsList.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ProjectsList
         * @static
         * @param {game.IProjectsList} message ProjectsList message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectsList.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectsList message from the specified reader or buffer.
         * @function decode
         * @memberof game.ProjectsList
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ProjectsList} ProjectsList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectsList.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ProjectsList();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.items && message.items.length))
                            message.items = [];
                        message.items.push($root.game.ProjectSummary.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectsList message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ProjectsList
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ProjectsList} ProjectsList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectsList.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectsList message.
         * @function verify
         * @memberof game.ProjectsList
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectsList.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.items != null && message.hasOwnProperty("items")) {
                if (!Array.isArray(message.items))
                    return "items: array expected";
                for (let i = 0; i < message.items.length; ++i) {
                    let error = $root.game.ProjectSummary.verify(message.items[i]);
                    if (error)
                        return "items." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ProjectsList message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ProjectsList
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ProjectsList} ProjectsList
         */
        ProjectsList.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ProjectsList)
                return object;
            let message = new $root.game.ProjectsList();
            if (object.items) {
                if (!Array.isArray(object.items))
                    throw TypeError(".game.ProjectsList.items: array expected");
                message.items = [];
                for (let i = 0; i < object.items.length; ++i) {
                    if (typeof object.items[i] !== "object")
                        throw TypeError(".game.ProjectsList.items: object expected");
                    message.items[i] = $root.game.ProjectSummary.fromObject(object.items[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ProjectsList message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ProjectsList
         * @static
         * @param {game.ProjectsList} message ProjectsList
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectsList.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults)
                object.items = [];
            if (message.items && message.items.length) {
                object.items = [];
                for (let j = 0; j < message.items.length; ++j)
                    object.items[j] = $root.game.ProjectSummary.toObject(message.items[j], options);
            }
            return object;
        };

        /**
         * Converts this ProjectsList to JSON.
         * @function toJSON
         * @memberof game.ProjectsList
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectsList.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectsList
         * @function getTypeUrl
         * @memberof game.ProjectsList
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectsList.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ProjectsList";
        };

        return ProjectsList;
    })();

    game.ProjectSummary = (function() {

        /**
         * Properties of a ProjectSummary.
         * @memberof game
         * @interface IProjectSummary
         * @property {string|null} [id] ProjectSummary id
         * @property {string|null} [name] ProjectSummary name
         * @property {string|null} [status] ProjectSummary status
         * @property {number|null} [progress_percent] ProjectSummary progress_percent
         */

        /**
         * Constructs a new ProjectSummary.
         * @memberof game
         * @classdesc Represents a ProjectSummary.
         * @implements IProjectSummary
         * @constructor
         * @param {game.IProjectSummary=} [properties] Properties to set
         */
        function ProjectSummary(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectSummary id.
         * @member {string} id
         * @memberof game.ProjectSummary
         * @instance
         */
        ProjectSummary.prototype.id = "";

        /**
         * ProjectSummary name.
         * @member {string} name
         * @memberof game.ProjectSummary
         * @instance
         */
        ProjectSummary.prototype.name = "";

        /**
         * ProjectSummary status.
         * @member {string} status
         * @memberof game.ProjectSummary
         * @instance
         */
        ProjectSummary.prototype.status = "";

        /**
         * ProjectSummary progress_percent.
         * @member {number} progress_percent
         * @memberof game.ProjectSummary
         * @instance
         */
        ProjectSummary.prototype.progress_percent = 0;

        /**
         * Creates a new ProjectSummary instance using the specified properties.
         * @function create
         * @memberof game.ProjectSummary
         * @static
         * @param {game.IProjectSummary=} [properties] Properties to set
         * @returns {game.ProjectSummary} ProjectSummary instance
         */
        ProjectSummary.create = function create(properties) {
            return new ProjectSummary(properties);
        };

        /**
         * Encodes the specified ProjectSummary message. Does not implicitly {@link game.ProjectSummary.verify|verify} messages.
         * @function encode
         * @memberof game.ProjectSummary
         * @static
         * @param {game.IProjectSummary} message ProjectSummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectSummary.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.status);
            if (message.progress_percent != null && Object.hasOwnProperty.call(message, "progress_percent"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.progress_percent);
            return writer;
        };

        /**
         * Encodes the specified ProjectSummary message, length delimited. Does not implicitly {@link game.ProjectSummary.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ProjectSummary
         * @static
         * @param {game.IProjectSummary} message ProjectSummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectSummary.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectSummary message from the specified reader or buffer.
         * @function decode
         * @memberof game.ProjectSummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ProjectSummary} ProjectSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectSummary.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ProjectSummary();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.status = reader.string();
                        break;
                    }
                case 4: {
                        message.progress_percent = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectSummary message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ProjectSummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ProjectSummary} ProjectSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectSummary.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectSummary message.
         * @function verify
         * @memberof game.ProjectSummary
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectSummary.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isString(message.status))
                    return "status: string expected";
            if (message.progress_percent != null && message.hasOwnProperty("progress_percent"))
                if (!$util.isInteger(message.progress_percent))
                    return "progress_percent: integer expected";
            return null;
        };

        /**
         * Creates a ProjectSummary message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ProjectSummary
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ProjectSummary} ProjectSummary
         */
        ProjectSummary.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ProjectSummary)
                return object;
            let message = new $root.game.ProjectSummary();
            if (object.id != null)
                message.id = String(object.id);
            if (object.name != null)
                message.name = String(object.name);
            if (object.status != null)
                message.status = String(object.status);
            if (object.progress_percent != null)
                message.progress_percent = object.progress_percent | 0;
            return message;
        };

        /**
         * Creates a plain object from a ProjectSummary message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ProjectSummary
         * @static
         * @param {game.ProjectSummary} message ProjectSummary
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectSummary.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults) {
                object.id = "";
                object.name = "";
                object.status = "";
                object.progress_percent = 0;
            }
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = message.status;
            if (message.progress_percent != null && message.hasOwnProperty("progress_percent"))
                object.progress_percent = message.progress_percent;
            return object;
        };

        /**
         * Converts this ProjectSummary to JSON.
         * @function toJSON
         * @memberof game.ProjectSummary
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectSummary.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectSummary
         * @function getTypeUrl
         * @memberof game.ProjectSummary
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectSummary.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ProjectSummary";
        };

        return ProjectSummary;
    })();

    game.ContentRequest = (function() {

        /**
         * Properties of a ContentRequest.
         * @memberof game
         * @interface IContentRequest
         */

        /**
         * Constructs a new ContentRequest.
         * @memberof game
         * @classdesc Represents a ContentRequest.
         * @implements IContentRequest
         * @constructor
         * @param {game.IContentRequest=} [properties] Properties to set
         */
        function ContentRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new ContentRequest instance using the specified properties.
         * @function create
         * @memberof game.ContentRequest
         * @static
         * @param {game.IContentRequest=} [properties] Properties to set
         * @returns {game.ContentRequest} ContentRequest instance
         */
        ContentRequest.create = function create(properties) {
            return new ContentRequest(properties);
        };

        /**
         * Encodes the specified ContentRequest message. Does not implicitly {@link game.ContentRequest.verify|verify} messages.
         * @function encode
         * @memberof game.ContentRequest
         * @static
         * @param {game.IContentRequest} message ContentRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ContentRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified ContentRequest message, length delimited. Does not implicitly {@link game.ContentRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ContentRequest
         * @static
         * @param {game.IContentRequest} message ContentRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ContentRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ContentRequest message from the specified reader or buffer.
         * @function decode
         * @memberof game.ContentRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ContentRequest} ContentRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ContentRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ContentRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ContentRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ContentRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ContentRequest} ContentRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ContentRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ContentRequest message.
         * @function verify
         * @memberof game.ContentRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ContentRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a ContentRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ContentRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ContentRequest} ContentRequest
         */
        ContentRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ContentRequest)
                return object;
            return new $root.game.ContentRequest();
        };

        /**
         * Creates a plain object from a ContentRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ContentRequest
         * @static
         * @param {game.ContentRequest} message ContentRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ContentRequest.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this ContentRequest to JSON.
         * @function toJSON
         * @memberof game.ContentRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ContentRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ContentRequest
         * @function getTypeUrl
         * @memberof game.ContentRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ContentRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ContentRequest";
        };

        return ContentRequest;
    })();

    game.ContentView = (function() {

        /**
         * Properties of a ContentView.
         * @memberof game
         * @interface IContentView
         * @property {Array.<game.IProductTypeView>|null} [product_types] ContentView product_types
         * @property {Array.<game.ITechnologyView>|null} [technologies] ContentView technologies
         * @property {Array.<string>|null} [perks] ContentView perks
         * @property {Array.<string>|null} [features] ContentView features
         */

        /**
         * Constructs a new ContentView.
         * @memberof game
         * @classdesc Represents a ContentView.
         * @implements IContentView
         * @constructor
         * @param {game.IContentView=} [properties] Properties to set
         */
        function ContentView(properties) {
            this.product_types = [];
            this.technologies = [];
            this.perks = [];
            this.features = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ContentView product_types.
         * @member {Array.<game.IProductTypeView>} product_types
         * @memberof game.ContentView
         * @instance
         */
        ContentView.prototype.product_types = $util.emptyArray;

        /**
         * ContentView technologies.
         * @member {Array.<game.ITechnologyView>} technologies
         * @memberof game.ContentView
         * @instance
         */
        ContentView.prototype.technologies = $util.emptyArray;

        /**
         * ContentView perks.
         * @member {Array.<string>} perks
         * @memberof game.ContentView
         * @instance
         */
        ContentView.prototype.perks = $util.emptyArray;

        /**
         * ContentView features.
         * @member {Array.<string>} features
         * @memberof game.ContentView
         * @instance
         */
        ContentView.prototype.features = $util.emptyArray;

        /**
         * Creates a new ContentView instance using the specified properties.
         * @function create
         * @memberof game.ContentView
         * @static
         * @param {game.IContentView=} [properties] Properties to set
         * @returns {game.ContentView} ContentView instance
         */
        ContentView.create = function create(properties) {
            return new ContentView(properties);
        };

        /**
         * Encodes the specified ContentView message. Does not implicitly {@link game.ContentView.verify|verify} messages.
         * @function encode
         * @memberof game.ContentView
         * @static
         * @param {game.IContentView} message ContentView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ContentView.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.product_types != null && message.product_types.length)
                for (let i = 0; i < message.product_types.length; ++i)
                    $root.game.ProductTypeView.encode(message.product_types[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.technologies != null && message.technologies.length)
                for (let i = 0; i < message.technologies.length; ++i)
                    $root.game.TechnologyView.encode(message.technologies[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.perks != null && message.perks.length)
                for (let i = 0; i < message.perks.length; ++i)
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.perks[i]);
            if (message.features != null && message.features.length)
                for (let i = 0; i < message.features.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.features[i]);
            return writer;
        };

        /**
         * Encodes the specified ContentView message, length delimited. Does not implicitly {@link game.ContentView.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ContentView
         * @static
         * @param {game.IContentView} message ContentView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ContentView.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ContentView message from the specified reader or buffer.
         * @function decode
         * @memberof game.ContentView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ContentView} ContentView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ContentView.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ContentView();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.product_types && message.product_types.length))
                            message.product_types = [];
                        message.product_types.push($root.game.ProductTypeView.decode(reader, reader.uint32()));
                        break;
                    }
                case 2: {
                        if (!(message.technologies && message.technologies.length))
                            message.technologies = [];
                        message.technologies.push($root.game.TechnologyView.decode(reader, reader.uint32()));
                        break;
                    }
                case 3: {
                        if (!(message.perks && message.perks.length))
                            message.perks = [];
                        message.perks.push(reader.string());
                        break;
                    }
                case 4: {
                        if (!(message.features && message.features.length))
                            message.features = [];
                        message.features.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ContentView message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ContentView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ContentView} ContentView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ContentView.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ContentView message.
         * @function verify
         * @memberof game.ContentView
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ContentView.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.product_types != null && message.hasOwnProperty("product_types")) {
                if (!Array.isArray(message.product_types))
                    return "product_types: array expected";
                for (let i = 0; i < message.product_types.length; ++i) {
                    let error = $root.game.ProductTypeView.verify(message.product_types[i]);
                    if (error)
                        return "product_types." + error;
                }
            }
            if (message.technologies != null && message.hasOwnProperty("technologies")) {
                if (!Array.isArray(message.technologies))
                    return "technologies: array expected";
                for (let i = 0; i < message.technologies.length; ++i) {
                    let error = $root.game.TechnologyView.verify(message.technologies[i]);
                    if (error)
                        return "technologies." + error;
                }
            }
            if (message.perks != null && message.hasOwnProperty("perks")) {
                if (!Array.isArray(message.perks))
                    return "perks: array expected";
                for (let i = 0; i < message.perks.length; ++i)
                    if (!$util.isString(message.perks[i]))
                        return "perks: string[] expected";
            }
            if (message.features != null && message.hasOwnProperty("features")) {
                if (!Array.isArray(message.features))
                    return "features: array expected";
                for (let i = 0; i < message.features.length; ++i)
                    if (!$util.isString(message.features[i]))
                        return "features: string[] expected";
            }
            return null;
        };

        /**
         * Creates a ContentView message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ContentView
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ContentView} ContentView
         */
        ContentView.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ContentView)
                return object;
            let message = new $root.game.ContentView();
            if (object.product_types) {
                if (!Array.isArray(object.product_types))
                    throw TypeError(".game.ContentView.product_types: array expected");
                message.product_types = [];
                for (let i = 0; i < object.product_types.length; ++i) {
                    if (typeof object.product_types[i] !== "object")
                        throw TypeError(".game.ContentView.product_types: object expected");
                    message.product_types[i] = $root.game.ProductTypeView.fromObject(object.product_types[i]);
                }
            }
            if (object.technologies) {
                if (!Array.isArray(object.technologies))
                    throw TypeError(".game.ContentView.technologies: array expected");
                message.technologies = [];
                for (let i = 0; i < object.technologies.length; ++i) {
                    if (typeof object.technologies[i] !== "object")
                        throw TypeError(".game.ContentView.technologies: object expected");
                    message.technologies[i] = $root.game.TechnologyView.fromObject(object.technologies[i]);
                }
            }
            if (object.perks) {
                if (!Array.isArray(object.perks))
                    throw TypeError(".game.ContentView.perks: array expected");
                message.perks = [];
                for (let i = 0; i < object.perks.length; ++i)
                    message.perks[i] = String(object.perks[i]);
            }
            if (object.features) {
                if (!Array.isArray(object.features))
                    throw TypeError(".game.ContentView.features: array expected");
                message.features = [];
                for (let i = 0; i < object.features.length; ++i)
                    message.features[i] = String(object.features[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a ContentView message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ContentView
         * @static
         * @param {game.ContentView} message ContentView
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ContentView.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults) {
                object.product_types = [];
                object.technologies = [];
                object.perks = [];
                object.features = [];
            }
            if (message.product_types && message.product_types.length) {
                object.product_types = [];
                for (let j = 0; j < message.product_types.length; ++j)
                    object.product_types[j] = $root.game.ProductTypeView.toObject(message.product_types[j], options);
            }
            if (message.technologies && message.technologies.length) {
                object.technologies = [];
                for (let j = 0; j < message.technologies.length; ++j)
                    object.technologies[j] = $root.game.TechnologyView.toObject(message.technologies[j], options);
            }
            if (message.perks && message.perks.length) {
                object.perks = [];
                for (let j = 0; j < message.perks.length; ++j)
                    object.perks[j] = message.perks[j];
            }
            if (message.features && message.features.length) {
                object.features = [];
                for (let j = 0; j < message.features.length; ++j)
                    object.features[j] = message.features[j];
            }
            return object;
        };

        /**
         * Converts this ContentView to JSON.
         * @function toJSON
         * @memberof game.ContentView
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ContentView.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ContentView
         * @function getTypeUrl
         * @memberof game.ContentView
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ContentView.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ContentView";
        };

        return ContentView;
    })();

    game.ProductTypeView = (function() {

        /**
         * Properties of a ProductTypeView.
         * @memberof game
         * @interface IProductTypeView
         * @property {string|null} [slug] ProductTypeView slug
         * @property {string|null} [name] ProductTypeView name
         * @property {Array.<string>|null} [subtypes] ProductTypeView subtypes
         * @property {Array.<string>|null} [required_categories] ProductTypeView required_categories
         * @property {Array.<string>|null} [required_types] ProductTypeView required_types
         * @property {Array.<string>|null} [allowed_categories] ProductTypeView allowed_categories
         * @property {Array.<string>|null} [allowed_types] ProductTypeView allowed_types
         */

        /**
         * Constructs a new ProductTypeView.
         * @memberof game
         * @classdesc Represents a ProductTypeView.
         * @implements IProductTypeView
         * @constructor
         * @param {game.IProductTypeView=} [properties] Properties to set
         */
        function ProductTypeView(properties) {
            this.subtypes = [];
            this.required_categories = [];
            this.required_types = [];
            this.allowed_categories = [];
            this.allowed_types = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProductTypeView slug.
         * @member {string} slug
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.slug = "";

        /**
         * ProductTypeView name.
         * @member {string} name
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.name = "";

        /**
         * ProductTypeView subtypes.
         * @member {Array.<string>} subtypes
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.subtypes = $util.emptyArray;

        /**
         * ProductTypeView required_categories.
         * @member {Array.<string>} required_categories
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.required_categories = $util.emptyArray;

        /**
         * ProductTypeView required_types.
         * @member {Array.<string>} required_types
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.required_types = $util.emptyArray;

        /**
         * ProductTypeView allowed_categories.
         * @member {Array.<string>} allowed_categories
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.allowed_categories = $util.emptyArray;

        /**
         * ProductTypeView allowed_types.
         * @member {Array.<string>} allowed_types
         * @memberof game.ProductTypeView
         * @instance
         */
        ProductTypeView.prototype.allowed_types = $util.emptyArray;

        /**
         * Creates a new ProductTypeView instance using the specified properties.
         * @function create
         * @memberof game.ProductTypeView
         * @static
         * @param {game.IProductTypeView=} [properties] Properties to set
         * @returns {game.ProductTypeView} ProductTypeView instance
         */
        ProductTypeView.create = function create(properties) {
            return new ProductTypeView(properties);
        };

        /**
         * Encodes the specified ProductTypeView message. Does not implicitly {@link game.ProductTypeView.verify|verify} messages.
         * @function encode
         * @memberof game.ProductTypeView
         * @static
         * @param {game.IProductTypeView} message ProductTypeView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProductTypeView.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.slug != null && Object.hasOwnProperty.call(message, "slug"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.slug);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.subtypes != null && message.subtypes.length)
                for (let i = 0; i < message.subtypes.length; ++i)
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.subtypes[i]);
            if (message.required_categories != null && message.required_categories.length)
                for (let i = 0; i < message.required_categories.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.required_categories[i]);
            if (message.required_types != null && message.required_types.length)
                for (let i = 0; i < message.required_types.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.required_types[i]);
            if (message.allowed_categories != null && message.allowed_categories.length)
                for (let i = 0; i < message.allowed_categories.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.allowed_categories[i]);
            if (message.allowed_types != null && message.allowed_types.length)
                for (let i = 0; i < message.allowed_types.length; ++i)
                    writer.uint32(/* id 7, wireType 2 =*/58).string(message.allowed_types[i]);
            return writer;
        };

        /**
         * Encodes the specified ProductTypeView message, length delimited. Does not implicitly {@link game.ProductTypeView.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ProductTypeView
         * @static
         * @param {game.IProductTypeView} message ProductTypeView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProductTypeView.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProductTypeView message from the specified reader or buffer.
         * @function decode
         * @memberof game.ProductTypeView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ProductTypeView} ProductTypeView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProductTypeView.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ProductTypeView();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.slug = reader.string();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.subtypes && message.subtypes.length))
                            message.subtypes = [];
                        message.subtypes.push(reader.string());
                        break;
                    }
                case 4: {
                        if (!(message.required_categories && message.required_categories.length))
                            message.required_categories = [];
                        message.required_categories.push(reader.string());
                        break;
                    }
                case 5: {
                        if (!(message.required_types && message.required_types.length))
                            message.required_types = [];
                        message.required_types.push(reader.string());
                        break;
                    }
                case 6: {
                        if (!(message.allowed_categories && message.allowed_categories.length))
                            message.allowed_categories = [];
                        message.allowed_categories.push(reader.string());
                        break;
                    }
                case 7: {
                        if (!(message.allowed_types && message.allowed_types.length))
                            message.allowed_types = [];
                        message.allowed_types.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProductTypeView message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ProductTypeView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ProductTypeView} ProductTypeView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProductTypeView.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProductTypeView message.
         * @function verify
         * @memberof game.ProductTypeView
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProductTypeView.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.slug != null && message.hasOwnProperty("slug"))
                if (!$util.isString(message.slug))
                    return "slug: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.subtypes != null && message.hasOwnProperty("subtypes")) {
                if (!Array.isArray(message.subtypes))
                    return "subtypes: array expected";
                for (let i = 0; i < message.subtypes.length; ++i)
                    if (!$util.isString(message.subtypes[i]))
                        return "subtypes: string[] expected";
            }
            if (message.required_categories != null && message.hasOwnProperty("required_categories")) {
                if (!Array.isArray(message.required_categories))
                    return "required_categories: array expected";
                for (let i = 0; i < message.required_categories.length; ++i)
                    if (!$util.isString(message.required_categories[i]))
                        return "required_categories: string[] expected";
            }
            if (message.required_types != null && message.hasOwnProperty("required_types")) {
                if (!Array.isArray(message.required_types))
                    return "required_types: array expected";
                for (let i = 0; i < message.required_types.length; ++i)
                    if (!$util.isString(message.required_types[i]))
                        return "required_types: string[] expected";
            }
            if (message.allowed_categories != null && message.hasOwnProperty("allowed_categories")) {
                if (!Array.isArray(message.allowed_categories))
                    return "allowed_categories: array expected";
                for (let i = 0; i < message.allowed_categories.length; ++i)
                    if (!$util.isString(message.allowed_categories[i]))
                        return "allowed_categories: string[] expected";
            }
            if (message.allowed_types != null && message.hasOwnProperty("allowed_types")) {
                if (!Array.isArray(message.allowed_types))
                    return "allowed_types: array expected";
                for (let i = 0; i < message.allowed_types.length; ++i)
                    if (!$util.isString(message.allowed_types[i]))
                        return "allowed_types: string[] expected";
            }
            return null;
        };

        /**
         * Creates a ProductTypeView message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ProductTypeView
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ProductTypeView} ProductTypeView
         */
        ProductTypeView.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ProductTypeView)
                return object;
            let message = new $root.game.ProductTypeView();
            if (object.slug != null)
                message.slug = String(object.slug);
            if (object.name != null)
                message.name = String(object.name);
            if (object.subtypes) {
                if (!Array.isArray(object.subtypes))
                    throw TypeError(".game.ProductTypeView.subtypes: array expected");
                message.subtypes = [];
                for (let i = 0; i < object.subtypes.length; ++i)
                    message.subtypes[i] = String(object.subtypes[i]);
            }
            if (object.required_categories) {
                if (!Array.isArray(object.required_categories))
                    throw TypeError(".game.ProductTypeView.required_categories: array expected");
                message.required_categories = [];
                for (let i = 0; i < object.required_categories.length; ++i)
                    message.required_categories[i] = String(object.required_categories[i]);
            }
            if (object.required_types) {
                if (!Array.isArray(object.required_types))
                    throw TypeError(".game.ProductTypeView.required_types: array expected");
                message.required_types = [];
                for (let i = 0; i < object.required_types.length; ++i)
                    message.required_types[i] = String(object.required_types[i]);
            }
            if (object.allowed_categories) {
                if (!Array.isArray(object.allowed_categories))
                    throw TypeError(".game.ProductTypeView.allowed_categories: array expected");
                message.allowed_categories = [];
                for (let i = 0; i < object.allowed_categories.length; ++i)
                    message.allowed_categories[i] = String(object.allowed_categories[i]);
            }
            if (object.allowed_types) {
                if (!Array.isArray(object.allowed_types))
                    throw TypeError(".game.ProductTypeView.allowed_types: array expected");
                message.allowed_types = [];
                for (let i = 0; i < object.allowed_types.length; ++i)
                    message.allowed_types[i] = String(object.allowed_types[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a ProductTypeView message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ProductTypeView
         * @static
         * @param {game.ProductTypeView} message ProductTypeView
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProductTypeView.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults) {
                object.subtypes = [];
                object.required_categories = [];
                object.required_types = [];
                object.allowed_categories = [];
                object.allowed_types = [];
            }
            if (options.defaults) {
                object.slug = "";
                object.name = "";
            }
            if (message.slug != null && message.hasOwnProperty("slug"))
                object.slug = message.slug;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.subtypes && message.subtypes.length) {
                object.subtypes = [];
                for (let j = 0; j < message.subtypes.length; ++j)
                    object.subtypes[j] = message.subtypes[j];
            }
            if (message.required_categories && message.required_categories.length) {
                object.required_categories = [];
                for (let j = 0; j < message.required_categories.length; ++j)
                    object.required_categories[j] = message.required_categories[j];
            }
            if (message.required_types && message.required_types.length) {
                object.required_types = [];
                for (let j = 0; j < message.required_types.length; ++j)
                    object.required_types[j] = message.required_types[j];
            }
            if (message.allowed_categories && message.allowed_categories.length) {
                object.allowed_categories = [];
                for (let j = 0; j < message.allowed_categories.length; ++j)
                    object.allowed_categories[j] = message.allowed_categories[j];
            }
            if (message.allowed_types && message.allowed_types.length) {
                object.allowed_types = [];
                for (let j = 0; j < message.allowed_types.length; ++j)
                    object.allowed_types[j] = message.allowed_types[j];
            }
            return object;
        };

        /**
         * Converts this ProductTypeView to JSON.
         * @function toJSON
         * @memberof game.ProductTypeView
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProductTypeView.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProductTypeView
         * @function getTypeUrl
         * @memberof game.ProductTypeView
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProductTypeView.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ProductTypeView";
        };

        return ProductTypeView;
    })();

    game.TechnologyView = (function() {

        /**
         * Properties of a TechnologyView.
         * @memberof game
         * @interface ITechnologyView
         * @property {string|null} [slug] TechnologyView slug
         * @property {string|null} [name] TechnologyView name
         * @property {string|null} [category] TechnologyView category
         * @property {Array.<string>|null} [types] TechnologyView types
         * @property {Array.<string>|null} [parent] TechnologyView parent
         * @property {Array.<string>|null} [children] TechnologyView children
         */

        /**
         * Constructs a new TechnologyView.
         * @memberof game
         * @classdesc Represents a TechnologyView.
         * @implements ITechnologyView
         * @constructor
         * @param {game.ITechnologyView=} [properties] Properties to set
         */
        function TechnologyView(properties) {
            this.types = [];
            this.parent = [];
            this.children = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TechnologyView slug.
         * @member {string} slug
         * @memberof game.TechnologyView
         * @instance
         */
        TechnologyView.prototype.slug = "";

        /**
         * TechnologyView name.
         * @member {string} name
         * @memberof game.TechnologyView
         * @instance
         */
        TechnologyView.prototype.name = "";

        /**
         * TechnologyView category.
         * @member {string} category
         * @memberof game.TechnologyView
         * @instance
         */
        TechnologyView.prototype.category = "";

        /**
         * TechnologyView types.
         * @member {Array.<string>} types
         * @memberof game.TechnologyView
         * @instance
         */
        TechnologyView.prototype.types = $util.emptyArray;

        /**
         * TechnologyView parent.
         * @member {Array.<string>} parent
         * @memberof game.TechnologyView
         * @instance
         */
        TechnologyView.prototype.parent = $util.emptyArray;

        /**
         * TechnologyView children.
         * @member {Array.<string>} children
         * @memberof game.TechnologyView
         * @instance
         */
        TechnologyView.prototype.children = $util.emptyArray;

        /**
         * Creates a new TechnologyView instance using the specified properties.
         * @function create
         * @memberof game.TechnologyView
         * @static
         * @param {game.ITechnologyView=} [properties] Properties to set
         * @returns {game.TechnologyView} TechnologyView instance
         */
        TechnologyView.create = function create(properties) {
            return new TechnologyView(properties);
        };

        /**
         * Encodes the specified TechnologyView message. Does not implicitly {@link game.TechnologyView.verify|verify} messages.
         * @function encode
         * @memberof game.TechnologyView
         * @static
         * @param {game.ITechnologyView} message TechnologyView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TechnologyView.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.slug != null && Object.hasOwnProperty.call(message, "slug"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.slug);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.category != null && Object.hasOwnProperty.call(message, "category"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.category);
            if (message.types != null && message.types.length)
                for (let i = 0; i < message.types.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.types[i]);
            if (message.parent != null && message.parent.length)
                for (let i = 0; i < message.parent.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.parent[i]);
            if (message.children != null && message.children.length)
                for (let i = 0; i < message.children.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.children[i]);
            return writer;
        };

        /**
         * Encodes the specified TechnologyView message, length delimited. Does not implicitly {@link game.TechnologyView.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.TechnologyView
         * @static
         * @param {game.ITechnologyView} message TechnologyView message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TechnologyView.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TechnologyView message from the specified reader or buffer.
         * @function decode
         * @memberof game.TechnologyView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.TechnologyView} TechnologyView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TechnologyView.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.TechnologyView();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.slug = reader.string();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.category = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.types && message.types.length))
                            message.types = [];
                        message.types.push(reader.string());
                        break;
                    }
                case 5: {
                        if (!(message.parent && message.parent.length))
                            message.parent = [];
                        message.parent.push(reader.string());
                        break;
                    }
                case 6: {
                        if (!(message.children && message.children.length))
                            message.children = [];
                        message.children.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TechnologyView message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.TechnologyView
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.TechnologyView} TechnologyView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TechnologyView.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TechnologyView message.
         * @function verify
         * @memberof game.TechnologyView
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TechnologyView.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.slug != null && message.hasOwnProperty("slug"))
                if (!$util.isString(message.slug))
                    return "slug: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.category != null && message.hasOwnProperty("category"))
                if (!$util.isString(message.category))
                    return "category: string expected";
            if (message.types != null && message.hasOwnProperty("types")) {
                if (!Array.isArray(message.types))
                    return "types: array expected";
                for (let i = 0; i < message.types.length; ++i)
                    if (!$util.isString(message.types[i]))
                        return "types: string[] expected";
            }
            if (message.parent != null && message.hasOwnProperty("parent")) {
                if (!Array.isArray(message.parent))
                    return "parent: array expected";
                for (let i = 0; i < message.parent.length; ++i)
                    if (!$util.isString(message.parent[i]))
                        return "parent: string[] expected";
            }
            if (message.children != null && message.hasOwnProperty("children")) {
                if (!Array.isArray(message.children))
                    return "children: array expected";
                for (let i = 0; i < message.children.length; ++i)
                    if (!$util.isString(message.children[i]))
                        return "children: string[] expected";
            }
            return null;
        };

        /**
         * Creates a TechnologyView message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.TechnologyView
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.TechnologyView} TechnologyView
         */
        TechnologyView.fromObject = function fromObject(object) {
            if (object instanceof $root.game.TechnologyView)
                return object;
            let message = new $root.game.TechnologyView();
            if (object.slug != null)
                message.slug = String(object.slug);
            if (object.name != null)
                message.name = String(object.name);
            if (object.category != null)
                message.category = String(object.category);
            if (object.types) {
                if (!Array.isArray(object.types))
                    throw TypeError(".game.TechnologyView.types: array expected");
                message.types = [];
                for (let i = 0; i < object.types.length; ++i)
                    message.types[i] = String(object.types[i]);
            }
            if (object.parent) {
                if (!Array.isArray(object.parent))
                    throw TypeError(".game.TechnologyView.parent: array expected");
                message.parent = [];
                for (let i = 0; i < object.parent.length; ++i)
                    message.parent[i] = String(object.parent[i]);
            }
            if (object.children) {
                if (!Array.isArray(object.children))
                    throw TypeError(".game.TechnologyView.children: array expected");
                message.children = [];
                for (let i = 0; i < object.children.length; ++i)
                    message.children[i] = String(object.children[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a TechnologyView message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.TechnologyView
         * @static
         * @param {game.TechnologyView} message TechnologyView
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TechnologyView.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults) {
                object.types = [];
                object.parent = [];
                object.children = [];
            }
            if (options.defaults) {
                object.slug = "";
                object.name = "";
                object.category = "";
            }
            if (message.slug != null && message.hasOwnProperty("slug"))
                object.slug = message.slug;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.category != null && message.hasOwnProperty("category"))
                object.category = message.category;
            if (message.types && message.types.length) {
                object.types = [];
                for (let j = 0; j < message.types.length; ++j)
                    object.types[j] = message.types[j];
            }
            if (message.parent && message.parent.length) {
                object.parent = [];
                for (let j = 0; j < message.parent.length; ++j)
                    object.parent[j] = message.parent[j];
            }
            if (message.children && message.children.length) {
                object.children = [];
                for (let j = 0; j < message.children.length; ++j)
                    object.children[j] = message.children[j];
            }
            return object;
        };

        /**
         * Converts this TechnologyView to JSON.
         * @function toJSON
         * @memberof game.TechnologyView
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TechnologyView.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TechnologyView
         * @function getTypeUrl
         * @memberof game.TechnologyView
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TechnologyView.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.TechnologyView";
        };

        return TechnologyView;
    })();

    game.CreateProject = (function() {

        /**
         * Properties of a CreateProject.
         * @memberof game
         * @interface ICreateProject
         * @property {string|null} [name] CreateProject name
         * @property {string|null} [type] CreateProject type
         * @property {string|null} [subtype] CreateProject subtype
         * @property {Array.<string>|null} [technologies] CreateProject technologies
         */

        /**
         * Constructs a new CreateProject.
         * @memberof game
         * @classdesc Represents a CreateProject.
         * @implements ICreateProject
         * @constructor
         * @param {game.ICreateProject=} [properties] Properties to set
         */
        function CreateProject(properties) {
            this.technologies = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CreateProject name.
         * @member {string} name
         * @memberof game.CreateProject
         * @instance
         */
        CreateProject.prototype.name = "";

        /**
         * CreateProject type.
         * @member {string} type
         * @memberof game.CreateProject
         * @instance
         */
        CreateProject.prototype.type = "";

        /**
         * CreateProject subtype.
         * @member {string} subtype
         * @memberof game.CreateProject
         * @instance
         */
        CreateProject.prototype.subtype = "";

        /**
         * CreateProject technologies.
         * @member {Array.<string>} technologies
         * @memberof game.CreateProject
         * @instance
         */
        CreateProject.prototype.technologies = $util.emptyArray;

        /**
         * Creates a new CreateProject instance using the specified properties.
         * @function create
         * @memberof game.CreateProject
         * @static
         * @param {game.ICreateProject=} [properties] Properties to set
         * @returns {game.CreateProject} CreateProject instance
         */
        CreateProject.create = function create(properties) {
            return new CreateProject(properties);
        };

        /**
         * Encodes the specified CreateProject message. Does not implicitly {@link game.CreateProject.verify|verify} messages.
         * @function encode
         * @memberof game.CreateProject
         * @static
         * @param {game.ICreateProject} message CreateProject message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateProject.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.type);
            if (message.subtype != null && Object.hasOwnProperty.call(message, "subtype"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.subtype);
            if (message.technologies != null && message.technologies.length)
                for (let i = 0; i < message.technologies.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.technologies[i]);
            return writer;
        };

        /**
         * Encodes the specified CreateProject message, length delimited. Does not implicitly {@link game.CreateProject.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.CreateProject
         * @static
         * @param {game.ICreateProject} message CreateProject message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateProject.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CreateProject message from the specified reader or buffer.
         * @function decode
         * @memberof game.CreateProject
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.CreateProject} CreateProject
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateProject.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.CreateProject();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.type = reader.string();
                        break;
                    }
                case 3: {
                        message.subtype = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.technologies && message.technologies.length))
                            message.technologies = [];
                        message.technologies.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CreateProject message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.CreateProject
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.CreateProject} CreateProject
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateProject.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CreateProject message.
         * @function verify
         * @memberof game.CreateProject
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CreateProject.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isString(message.type))
                    return "type: string expected";
            if (message.subtype != null && message.hasOwnProperty("subtype"))
                if (!$util.isString(message.subtype))
                    return "subtype: string expected";
            if (message.technologies != null && message.hasOwnProperty("technologies")) {
                if (!Array.isArray(message.technologies))
                    return "technologies: array expected";
                for (let i = 0; i < message.technologies.length; ++i)
                    if (!$util.isString(message.technologies[i]))
                        return "technologies: string[] expected";
            }
            return null;
        };

        /**
         * Creates a CreateProject message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.CreateProject
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.CreateProject} CreateProject
         */
        CreateProject.fromObject = function fromObject(object) {
            if (object instanceof $root.game.CreateProject)
                return object;
            let message = new $root.game.CreateProject();
            if (object.name != null)
                message.name = String(object.name);
            if (object.type != null)
                message.type = String(object.type);
            if (object.subtype != null)
                message.subtype = String(object.subtype);
            if (object.technologies) {
                if (!Array.isArray(object.technologies))
                    throw TypeError(".game.CreateProject.technologies: array expected");
                message.technologies = [];
                for (let i = 0; i < object.technologies.length; ++i)
                    message.technologies[i] = String(object.technologies[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a CreateProject message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.CreateProject
         * @static
         * @param {game.CreateProject} message CreateProject
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CreateProject.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.arrays || options.defaults)
                object.technologies = [];
            if (options.defaults) {
                object.name = "";
                object.type = "";
                object.subtype = "";
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = message.type;
            if (message.subtype != null && message.hasOwnProperty("subtype"))
                object.subtype = message.subtype;
            if (message.technologies && message.technologies.length) {
                object.technologies = [];
                for (let j = 0; j < message.technologies.length; ++j)
                    object.technologies[j] = message.technologies[j];
            }
            return object;
        };

        /**
         * Converts this CreateProject to JSON.
         * @function toJSON
         * @memberof game.CreateProject
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CreateProject.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CreateProject
         * @function getTypeUrl
         * @memberof game.CreateProject
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CreateProject.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.CreateProject";
        };

        return CreateProject;
    })();

    game.ProjectCreated = (function() {

        /**
         * Properties of a ProjectCreated.
         * @memberof game
         * @interface IProjectCreated
         * @property {string|null} [id] ProjectCreated id
         */

        /**
         * Constructs a new ProjectCreated.
         * @memberof game
         * @classdesc Represents a ProjectCreated.
         * @implements IProjectCreated
         * @constructor
         * @param {game.IProjectCreated=} [properties] Properties to set
         */
        function ProjectCreated(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectCreated id.
         * @member {string} id
         * @memberof game.ProjectCreated
         * @instance
         */
        ProjectCreated.prototype.id = "";

        /**
         * Creates a new ProjectCreated instance using the specified properties.
         * @function create
         * @memberof game.ProjectCreated
         * @static
         * @param {game.IProjectCreated=} [properties] Properties to set
         * @returns {game.ProjectCreated} ProjectCreated instance
         */
        ProjectCreated.create = function create(properties) {
            return new ProjectCreated(properties);
        };

        /**
         * Encodes the specified ProjectCreated message. Does not implicitly {@link game.ProjectCreated.verify|verify} messages.
         * @function encode
         * @memberof game.ProjectCreated
         * @static
         * @param {game.IProjectCreated} message ProjectCreated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectCreated.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            return writer;
        };

        /**
         * Encodes the specified ProjectCreated message, length delimited. Does not implicitly {@link game.ProjectCreated.verify|verify} messages.
         * @function encodeDelimited
         * @memberof game.ProjectCreated
         * @static
         * @param {game.IProjectCreated} message ProjectCreated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectCreated.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectCreated message from the specified reader or buffer.
         * @function decode
         * @memberof game.ProjectCreated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {game.ProjectCreated} ProjectCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectCreated.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            let end = length === undefined ? reader.len : reader.pos + length, message = new $root.game.ProjectCreated();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectCreated message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof game.ProjectCreated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {game.ProjectCreated} ProjectCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectCreated.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectCreated message.
         * @function verify
         * @memberof game.ProjectCreated
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectCreated.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            return null;
        };

        /**
         * Creates a ProjectCreated message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof game.ProjectCreated
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {game.ProjectCreated} ProjectCreated
         */
        ProjectCreated.fromObject = function fromObject(object) {
            if (object instanceof $root.game.ProjectCreated)
                return object;
            let message = new $root.game.ProjectCreated();
            if (object.id != null)
                message.id = String(object.id);
            return message;
        };

        /**
         * Creates a plain object from a ProjectCreated message. Also converts values to other types if specified.
         * @function toObject
         * @memberof game.ProjectCreated
         * @static
         * @param {game.ProjectCreated} message ProjectCreated
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectCreated.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            let object = {};
            if (options.defaults)
                object.id = "";
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            return object;
        };

        /**
         * Converts this ProjectCreated to JSON.
         * @function toJSON
         * @memberof game.ProjectCreated
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectCreated.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectCreated
         * @function getTypeUrl
         * @memberof game.ProjectCreated
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectCreated.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/game.ProjectCreated";
        };

        return ProjectCreated;
    })();

    return game;
})();

export { $root as default };
