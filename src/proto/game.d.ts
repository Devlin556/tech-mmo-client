import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace game. */
export namespace game {

    /** Properties of an Envelope. */
    interface IEnvelope {

        /** Envelope connect_request */
        connect_request?: (game.IConnectRequest|null);

        /** Envelope connect_ack */
        connect_ack?: (game.IConnectAck|null);

        /** Envelope server_snapshot */
        server_snapshot?: (game.IServerSnapshot|null);

        /** Envelope start_product */
        start_product?: (game.IStartProduct|null);

        /** Envelope progress_update */
        progress_update?: (game.IProgressUpdate|null);

        /** Envelope pause_project */
        pause_project?: (game.IProjectRef|null);

        /** Envelope resume_project */
        resume_project?: (game.IProjectRef|null);

        /** Envelope list_projects */
        list_projects?: (game.IListProjects|null);

        /** Envelope projects_list */
        projects_list?: (game.IProjectsList|null);

        /** Envelope content_request */
        content_request?: (game.IContentRequest|null);

        /** Envelope content */
        content?: (game.IContentView|null);

        /** Envelope create_project */
        create_project?: (game.ICreateProject|null);

        /** Envelope project_created */
        project_created?: (game.IProjectCreated|null);
    }

    /** Represents an Envelope. */
    class Envelope implements IEnvelope {

        /**
         * Constructs a new Envelope.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IEnvelope);

        /** Envelope connect_request. */
        public connect_request?: (game.IConnectRequest|null);

        /** Envelope connect_ack. */
        public connect_ack?: (game.IConnectAck|null);

        /** Envelope server_snapshot. */
        public server_snapshot?: (game.IServerSnapshot|null);

        /** Envelope start_product. */
        public start_product?: (game.IStartProduct|null);

        /** Envelope progress_update. */
        public progress_update?: (game.IProgressUpdate|null);

        /** Envelope pause_project. */
        public pause_project?: (game.IProjectRef|null);

        /** Envelope resume_project. */
        public resume_project?: (game.IProjectRef|null);

        /** Envelope list_projects. */
        public list_projects?: (game.IListProjects|null);

        /** Envelope projects_list. */
        public projects_list?: (game.IProjectsList|null);

        /** Envelope content_request. */
        public content_request?: (game.IContentRequest|null);

        /** Envelope content. */
        public content?: (game.IContentView|null);

        /** Envelope create_project. */
        public create_project?: (game.ICreateProject|null);

        /** Envelope project_created. */
        public project_created?: (game.IProjectCreated|null);

        /** Envelope payload. */
        public payload?: ("connect_request"|"connect_ack"|"server_snapshot"|"start_product"|"progress_update"|"pause_project"|"resume_project"|"list_projects"|"projects_list"|"content_request"|"content"|"create_project"|"project_created");

        /**
         * Creates a new Envelope instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Envelope instance
         */
        public static create(properties?: game.IEnvelope): game.Envelope;

        /**
         * Encodes the specified Envelope message. Does not implicitly {@link game.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IEnvelope, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Envelope message, length delimited. Does not implicitly {@link game.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IEnvelope, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.Envelope;

        /**
         * Decodes an Envelope message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.Envelope;

        /**
         * Verifies an Envelope message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Envelope message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Envelope
         */
        public static fromObject(object: { [k: string]: any }): game.Envelope;

        /**
         * Creates a plain object from an Envelope message. Also converts values to other types if specified.
         * @param message Envelope
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.Envelope, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Envelope to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Envelope
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ConnectRequest. */
    interface IConnectRequest {

        /** ConnectRequest token */
        token?: (string|null);

        /** ConnectRequest player_id */
        player_id?: (string|null);
    }

    /** Represents a ConnectRequest. */
    class ConnectRequest implements IConnectRequest {

        /**
         * Constructs a new ConnectRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IConnectRequest);

        /** ConnectRequest token. */
        public token: string;

        /** ConnectRequest player_id. */
        public player_id: string;

        /**
         * Creates a new ConnectRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ConnectRequest instance
         */
        public static create(properties?: game.IConnectRequest): game.ConnectRequest;

        /**
         * Encodes the specified ConnectRequest message. Does not implicitly {@link game.ConnectRequest.verify|verify} messages.
         * @param message ConnectRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IConnectRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ConnectRequest message, length delimited. Does not implicitly {@link game.ConnectRequest.verify|verify} messages.
         * @param message ConnectRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IConnectRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ConnectRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ConnectRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ConnectRequest;

        /**
         * Decodes a ConnectRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ConnectRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ConnectRequest;

        /**
         * Verifies a ConnectRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ConnectRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ConnectRequest
         */
        public static fromObject(object: { [k: string]: any }): game.ConnectRequest;

        /**
         * Creates a plain object from a ConnectRequest message. Also converts values to other types if specified.
         * @param message ConnectRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ConnectRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ConnectRequest to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ConnectRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ConnectAck. */
    interface IConnectAck {

        /** ConnectAck session_id */
        session_id?: (string|null);
    }

    /** Represents a ConnectAck. */
    class ConnectAck implements IConnectAck {

        /**
         * Constructs a new ConnectAck.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IConnectAck);

        /** ConnectAck session_id. */
        public session_id: string;

        /**
         * Creates a new ConnectAck instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ConnectAck instance
         */
        public static create(properties?: game.IConnectAck): game.ConnectAck;

        /**
         * Encodes the specified ConnectAck message. Does not implicitly {@link game.ConnectAck.verify|verify} messages.
         * @param message ConnectAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IConnectAck, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ConnectAck message, length delimited. Does not implicitly {@link game.ConnectAck.verify|verify} messages.
         * @param message ConnectAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IConnectAck, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ConnectAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ConnectAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ConnectAck;

        /**
         * Decodes a ConnectAck message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ConnectAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ConnectAck;

        /**
         * Verifies a ConnectAck message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ConnectAck message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ConnectAck
         */
        public static fromObject(object: { [k: string]: any }): game.ConnectAck;

        /**
         * Creates a plain object from a ConnectAck message. Also converts values to other types if specified.
         * @param message ConnectAck
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ConnectAck, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ConnectAck to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ConnectAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ServerSnapshot. */
    interface IServerSnapshot {

        /** ServerSnapshot tick */
        tick?: (number|Long|null);

        /** ServerSnapshot product */
        product?: (game.IProduct|null);

        /** ServerSnapshot player */
        player?: (game.IPlayerView|null);

        /** ServerSnapshot projects */
        projects?: (game.IProjectSummary[]|null);

        /** ServerSnapshot content */
        content?: (game.IContentView|null);
    }

    /** Represents a ServerSnapshot. */
    class ServerSnapshot implements IServerSnapshot {

        /**
         * Constructs a new ServerSnapshot.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IServerSnapshot);

        /** ServerSnapshot tick. */
        public tick: (number|Long);

        /** ServerSnapshot product. */
        public product?: (game.IProduct|null);

        /** ServerSnapshot player. */
        public player?: (game.IPlayerView|null);

        /** ServerSnapshot projects. */
        public projects: game.IProjectSummary[];

        /** ServerSnapshot content. */
        public content?: (game.IContentView|null);

        /**
         * Creates a new ServerSnapshot instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ServerSnapshot instance
         */
        public static create(properties?: game.IServerSnapshot): game.ServerSnapshot;

        /**
         * Encodes the specified ServerSnapshot message. Does not implicitly {@link game.ServerSnapshot.verify|verify} messages.
         * @param message ServerSnapshot message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IServerSnapshot, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ServerSnapshot message, length delimited. Does not implicitly {@link game.ServerSnapshot.verify|verify} messages.
         * @param message ServerSnapshot message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IServerSnapshot, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ServerSnapshot message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ServerSnapshot
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ServerSnapshot;

        /**
         * Decodes a ServerSnapshot message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ServerSnapshot
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ServerSnapshot;

        /**
         * Verifies a ServerSnapshot message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ServerSnapshot message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ServerSnapshot
         */
        public static fromObject(object: { [k: string]: any }): game.ServerSnapshot;

        /**
         * Creates a plain object from a ServerSnapshot message. Also converts values to other types if specified.
         * @param message ServerSnapshot
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ServerSnapshot, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ServerSnapshot to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ServerSnapshot
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a StartProduct. */
    interface IStartProduct {

        /** StartProduct name */
        name?: (string|null);

        /** StartProduct technologies */
        technologies?: (string[]|null);
    }

    /** Represents a StartProduct. */
    class StartProduct implements IStartProduct {

        /**
         * Constructs a new StartProduct.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IStartProduct);

        /** StartProduct name. */
        public name: string;

        /** StartProduct technologies. */
        public technologies: string[];

        /**
         * Creates a new StartProduct instance using the specified properties.
         * @param [properties] Properties to set
         * @returns StartProduct instance
         */
        public static create(properties?: game.IStartProduct): game.StartProduct;

        /**
         * Encodes the specified StartProduct message. Does not implicitly {@link game.StartProduct.verify|verify} messages.
         * @param message StartProduct message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IStartProduct, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified StartProduct message, length delimited. Does not implicitly {@link game.StartProduct.verify|verify} messages.
         * @param message StartProduct message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IStartProduct, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a StartProduct message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns StartProduct
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.StartProduct;

        /**
         * Decodes a StartProduct message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns StartProduct
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.StartProduct;

        /**
         * Verifies a StartProduct message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a StartProduct message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns StartProduct
         */
        public static fromObject(object: { [k: string]: any }): game.StartProduct;

        /**
         * Creates a plain object from a StartProduct message. Also converts values to other types if specified.
         * @param message StartProduct
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.StartProduct, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this StartProduct to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for StartProduct
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ProgressUpdate. */
    interface IProgressUpdate {

        /** ProgressUpdate name */
        name?: (string|null);

        /** ProgressUpdate progress_percent */
        progress_percent?: (number|null);

        /** ProgressUpdate project_id */
        project_id?: (string|null);
    }

    /** Represents a ProgressUpdate. */
    class ProgressUpdate implements IProgressUpdate {

        /**
         * Constructs a new ProgressUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProgressUpdate);

        /** ProgressUpdate name. */
        public name: string;

        /** ProgressUpdate progress_percent. */
        public progress_percent: number;

        /** ProgressUpdate project_id. */
        public project_id: string;

        /**
         * Creates a new ProgressUpdate instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProgressUpdate instance
         */
        public static create(properties?: game.IProgressUpdate): game.ProgressUpdate;

        /**
         * Encodes the specified ProgressUpdate message. Does not implicitly {@link game.ProgressUpdate.verify|verify} messages.
         * @param message ProgressUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProgressUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProgressUpdate message, length delimited. Does not implicitly {@link game.ProgressUpdate.verify|verify} messages.
         * @param message ProgressUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProgressUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProgressUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProgressUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ProgressUpdate;

        /**
         * Decodes a ProgressUpdate message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProgressUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ProgressUpdate;

        /**
         * Verifies a ProgressUpdate message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProgressUpdate message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProgressUpdate
         */
        public static fromObject(object: { [k: string]: any }): game.ProgressUpdate;

        /**
         * Creates a plain object from a ProgressUpdate message. Also converts values to other types if specified.
         * @param message ProgressUpdate
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ProgressUpdate, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProgressUpdate to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ProgressUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Product. */
    interface IProduct {

        /** Product name */
        name?: (string|null);

        /** Product technologies */
        technologies?: (string[]|null);

        /** Product progress_percent */
        progress_percent?: (number|null);
    }

    /** Represents a Product. */
    class Product implements IProduct {

        /**
         * Constructs a new Product.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProduct);

        /** Product name. */
        public name: string;

        /** Product technologies. */
        public technologies: string[];

        /** Product progress_percent. */
        public progress_percent: number;

        /**
         * Creates a new Product instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Product instance
         */
        public static create(properties?: game.IProduct): game.Product;

        /**
         * Encodes the specified Product message. Does not implicitly {@link game.Product.verify|verify} messages.
         * @param message Product message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProduct, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Product message, length delimited. Does not implicitly {@link game.Product.verify|verify} messages.
         * @param message Product message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProduct, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Product message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Product
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.Product;

        /**
         * Decodes a Product message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Product
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.Product;

        /**
         * Verifies a Product message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Product message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Product
         */
        public static fromObject(object: { [k: string]: any }): game.Product;

        /**
         * Creates a plain object from a Product message. Also converts values to other types if specified.
         * @param message Product
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.Product, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Product to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Product
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlayerView. */
    interface IPlayerView {

        /** PlayerView id */
        id?: (string|null);

        /** PlayerView skills */
        skills?: ({ [k: string]: game.ISkillVO }|null);

        /** PlayerView perks */
        perks?: (string[]|null);
    }

    /** Represents a PlayerView. */
    class PlayerView implements IPlayerView {

        /**
         * Constructs a new PlayerView.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IPlayerView);

        /** PlayerView id. */
        public id: string;

        /** PlayerView skills. */
        public skills: { [k: string]: game.ISkillVO };

        /** PlayerView perks. */
        public perks: string[];

        /**
         * Creates a new PlayerView instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerView instance
         */
        public static create(properties?: game.IPlayerView): game.PlayerView;

        /**
         * Encodes the specified PlayerView message. Does not implicitly {@link game.PlayerView.verify|verify} messages.
         * @param message PlayerView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IPlayerView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerView message, length delimited. Does not implicitly {@link game.PlayerView.verify|verify} messages.
         * @param message PlayerView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IPlayerView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerView message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.PlayerView;

        /**
         * Decodes a PlayerView message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.PlayerView;

        /**
         * Verifies a PlayerView message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerView message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerView
         */
        public static fromObject(object: { [k: string]: any }): game.PlayerView;

        /**
         * Creates a plain object from a PlayerView message. Also converts values to other types if specified.
         * @param message PlayerView
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.PlayerView, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerView to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerView
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SkillVO. */
    interface ISkillVO {

        /** SkillVO level */
        level?: (number|null);

        /** SkillVO xp */
        xp?: (number|null);
    }

    /** Represents a SkillVO. */
    class SkillVO implements ISkillVO {

        /**
         * Constructs a new SkillVO.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.ISkillVO);

        /** SkillVO level. */
        public level: number;

        /** SkillVO xp. */
        public xp: number;

        /**
         * Creates a new SkillVO instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SkillVO instance
         */
        public static create(properties?: game.ISkillVO): game.SkillVO;

        /**
         * Encodes the specified SkillVO message. Does not implicitly {@link game.SkillVO.verify|verify} messages.
         * @param message SkillVO message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.ISkillVO, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SkillVO message, length delimited. Does not implicitly {@link game.SkillVO.verify|verify} messages.
         * @param message SkillVO message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.ISkillVO, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SkillVO message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SkillVO
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.SkillVO;

        /**
         * Decodes a SkillVO message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SkillVO
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.SkillVO;

        /**
         * Verifies a SkillVO message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SkillVO message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SkillVO
         */
        public static fromObject(object: { [k: string]: any }): game.SkillVO;

        /**
         * Creates a plain object from a SkillVO message. Also converts values to other types if specified.
         * @param message SkillVO
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.SkillVO, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SkillVO to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SkillVO
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ProjectRef. */
    interface IProjectRef {

        /** ProjectRef id */
        id?: (string|null);
    }

    /** Represents a ProjectRef. */
    class ProjectRef implements IProjectRef {

        /**
         * Constructs a new ProjectRef.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProjectRef);

        /** ProjectRef id. */
        public id: string;

        /**
         * Creates a new ProjectRef instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProjectRef instance
         */
        public static create(properties?: game.IProjectRef): game.ProjectRef;

        /**
         * Encodes the specified ProjectRef message. Does not implicitly {@link game.ProjectRef.verify|verify} messages.
         * @param message ProjectRef message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProjectRef, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProjectRef message, length delimited. Does not implicitly {@link game.ProjectRef.verify|verify} messages.
         * @param message ProjectRef message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProjectRef, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProjectRef message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProjectRef
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ProjectRef;

        /**
         * Decodes a ProjectRef message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProjectRef
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ProjectRef;

        /**
         * Verifies a ProjectRef message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProjectRef message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProjectRef
         */
        public static fromObject(object: { [k: string]: any }): game.ProjectRef;

        /**
         * Creates a plain object from a ProjectRef message. Also converts values to other types if specified.
         * @param message ProjectRef
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ProjectRef, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProjectRef to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ProjectRef
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ListProjects. */
    interface IListProjects {
    }

    /** Represents a ListProjects. */
    class ListProjects implements IListProjects {

        /**
         * Constructs a new ListProjects.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IListProjects);

        /**
         * Creates a new ListProjects instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ListProjects instance
         */
        public static create(properties?: game.IListProjects): game.ListProjects;

        /**
         * Encodes the specified ListProjects message. Does not implicitly {@link game.ListProjects.verify|verify} messages.
         * @param message ListProjects message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IListProjects, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ListProjects message, length delimited. Does not implicitly {@link game.ListProjects.verify|verify} messages.
         * @param message ListProjects message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IListProjects, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ListProjects message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ListProjects
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ListProjects;

        /**
         * Decodes a ListProjects message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ListProjects
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ListProjects;

        /**
         * Verifies a ListProjects message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ListProjects message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ListProjects
         */
        public static fromObject(object: { [k: string]: any }): game.ListProjects;

        /**
         * Creates a plain object from a ListProjects message. Also converts values to other types if specified.
         * @param message ListProjects
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ListProjects, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ListProjects to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ListProjects
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ProjectsList. */
    interface IProjectsList {

        /** ProjectsList items */
        items?: (game.IProjectSummary[]|null);
    }

    /** Represents a ProjectsList. */
    class ProjectsList implements IProjectsList {

        /**
         * Constructs a new ProjectsList.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProjectsList);

        /** ProjectsList items. */
        public items: game.IProjectSummary[];

        /**
         * Creates a new ProjectsList instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProjectsList instance
         */
        public static create(properties?: game.IProjectsList): game.ProjectsList;

        /**
         * Encodes the specified ProjectsList message. Does not implicitly {@link game.ProjectsList.verify|verify} messages.
         * @param message ProjectsList message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProjectsList, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProjectsList message, length delimited. Does not implicitly {@link game.ProjectsList.verify|verify} messages.
         * @param message ProjectsList message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProjectsList, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProjectsList message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProjectsList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ProjectsList;

        /**
         * Decodes a ProjectsList message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProjectsList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ProjectsList;

        /**
         * Verifies a ProjectsList message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProjectsList message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProjectsList
         */
        public static fromObject(object: { [k: string]: any }): game.ProjectsList;

        /**
         * Creates a plain object from a ProjectsList message. Also converts values to other types if specified.
         * @param message ProjectsList
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ProjectsList, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProjectsList to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ProjectsList
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ProjectSummary. */
    interface IProjectSummary {

        /** ProjectSummary id */
        id?: (string|null);

        /** ProjectSummary name */
        name?: (string|null);

        /** ProjectSummary status */
        status?: (string|null);

        /** ProjectSummary progress_percent */
        progress_percent?: (number|null);
    }

    /** Represents a ProjectSummary. */
    class ProjectSummary implements IProjectSummary {

        /**
         * Constructs a new ProjectSummary.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProjectSummary);

        /** ProjectSummary id. */
        public id: string;

        /** ProjectSummary name. */
        public name: string;

        /** ProjectSummary status. */
        public status: string;

        /** ProjectSummary progress_percent. */
        public progress_percent: number;

        /**
         * Creates a new ProjectSummary instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProjectSummary instance
         */
        public static create(properties?: game.IProjectSummary): game.ProjectSummary;

        /**
         * Encodes the specified ProjectSummary message. Does not implicitly {@link game.ProjectSummary.verify|verify} messages.
         * @param message ProjectSummary message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProjectSummary, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProjectSummary message, length delimited. Does not implicitly {@link game.ProjectSummary.verify|verify} messages.
         * @param message ProjectSummary message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProjectSummary, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProjectSummary message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProjectSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ProjectSummary;

        /**
         * Decodes a ProjectSummary message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProjectSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ProjectSummary;

        /**
         * Verifies a ProjectSummary message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProjectSummary message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProjectSummary
         */
        public static fromObject(object: { [k: string]: any }): game.ProjectSummary;

        /**
         * Creates a plain object from a ProjectSummary message. Also converts values to other types if specified.
         * @param message ProjectSummary
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ProjectSummary, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProjectSummary to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ProjectSummary
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ContentRequest. */
    interface IContentRequest {
    }

    /** Represents a ContentRequest. */
    class ContentRequest implements IContentRequest {

        /**
         * Constructs a new ContentRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IContentRequest);

        /**
         * Creates a new ContentRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ContentRequest instance
         */
        public static create(properties?: game.IContentRequest): game.ContentRequest;

        /**
         * Encodes the specified ContentRequest message. Does not implicitly {@link game.ContentRequest.verify|verify} messages.
         * @param message ContentRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IContentRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ContentRequest message, length delimited. Does not implicitly {@link game.ContentRequest.verify|verify} messages.
         * @param message ContentRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IContentRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ContentRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ContentRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ContentRequest;

        /**
         * Decodes a ContentRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ContentRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ContentRequest;

        /**
         * Verifies a ContentRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ContentRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ContentRequest
         */
        public static fromObject(object: { [k: string]: any }): game.ContentRequest;

        /**
         * Creates a plain object from a ContentRequest message. Also converts values to other types if specified.
         * @param message ContentRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ContentRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ContentRequest to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ContentRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ContentView. */
    interface IContentView {

        /** ContentView product_types */
        product_types?: (game.IProductTypeView[]|null);

        /** ContentView technologies */
        technologies?: (game.ITechnologyView[]|null);

        /** ContentView perks */
        perks?: (string[]|null);

        /** ContentView features */
        features?: (string[]|null);
    }

    /** Represents a ContentView. */
    class ContentView implements IContentView {

        /**
         * Constructs a new ContentView.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IContentView);

        /** ContentView product_types. */
        public product_types: game.IProductTypeView[];

        /** ContentView technologies. */
        public technologies: game.ITechnologyView[];

        /** ContentView perks. */
        public perks: string[];

        /** ContentView features. */
        public features: string[];

        /**
         * Creates a new ContentView instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ContentView instance
         */
        public static create(properties?: game.IContentView): game.ContentView;

        /**
         * Encodes the specified ContentView message. Does not implicitly {@link game.ContentView.verify|verify} messages.
         * @param message ContentView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IContentView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ContentView message, length delimited. Does not implicitly {@link game.ContentView.verify|verify} messages.
         * @param message ContentView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IContentView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ContentView message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ContentView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ContentView;

        /**
         * Decodes a ContentView message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ContentView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ContentView;

        /**
         * Verifies a ContentView message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ContentView message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ContentView
         */
        public static fromObject(object: { [k: string]: any }): game.ContentView;

        /**
         * Creates a plain object from a ContentView message. Also converts values to other types if specified.
         * @param message ContentView
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ContentView, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ContentView to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ContentView
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ProductTypeView. */
    interface IProductTypeView {

        /** ProductTypeView slug */
        slug?: (string|null);

        /** ProductTypeView name */
        name?: (string|null);

        /** ProductTypeView subtypes */
        subtypes?: (string[]|null);

        /** ProductTypeView required_categories */
        required_categories?: (string[]|null);

        /** ProductTypeView required_types */
        required_types?: (string[]|null);

        /** ProductTypeView allowed_categories */
        allowed_categories?: (string[]|null);

        /** ProductTypeView allowed_types */
        allowed_types?: (string[]|null);
    }

    /** Represents a ProductTypeView. */
    class ProductTypeView implements IProductTypeView {

        /**
         * Constructs a new ProductTypeView.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProductTypeView);

        /** ProductTypeView slug. */
        public slug: string;

        /** ProductTypeView name. */
        public name: string;

        /** ProductTypeView subtypes. */
        public subtypes: string[];

        /** ProductTypeView required_categories. */
        public required_categories: string[];

        /** ProductTypeView required_types. */
        public required_types: string[];

        /** ProductTypeView allowed_categories. */
        public allowed_categories: string[];

        /** ProductTypeView allowed_types. */
        public allowed_types: string[];

        /**
         * Creates a new ProductTypeView instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProductTypeView instance
         */
        public static create(properties?: game.IProductTypeView): game.ProductTypeView;

        /**
         * Encodes the specified ProductTypeView message. Does not implicitly {@link game.ProductTypeView.verify|verify} messages.
         * @param message ProductTypeView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProductTypeView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProductTypeView message, length delimited. Does not implicitly {@link game.ProductTypeView.verify|verify} messages.
         * @param message ProductTypeView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProductTypeView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProductTypeView message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProductTypeView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ProductTypeView;

        /**
         * Decodes a ProductTypeView message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProductTypeView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ProductTypeView;

        /**
         * Verifies a ProductTypeView message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProductTypeView message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProductTypeView
         */
        public static fromObject(object: { [k: string]: any }): game.ProductTypeView;

        /**
         * Creates a plain object from a ProductTypeView message. Also converts values to other types if specified.
         * @param message ProductTypeView
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ProductTypeView, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProductTypeView to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ProductTypeView
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TechnologyView. */
    interface ITechnologyView {

        /** TechnologyView slug */
        slug?: (string|null);

        /** TechnologyView name */
        name?: (string|null);

        /** TechnologyView category */
        category?: (string|null);

        /** TechnologyView types */
        types?: (string[]|null);

        /** TechnologyView parent */
        parent?: (string[]|null);

        /** TechnologyView children */
        children?: (string[]|null);
    }

    /** Represents a TechnologyView. */
    class TechnologyView implements ITechnologyView {

        /**
         * Constructs a new TechnologyView.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.ITechnologyView);

        /** TechnologyView slug. */
        public slug: string;

        /** TechnologyView name. */
        public name: string;

        /** TechnologyView category. */
        public category: string;

        /** TechnologyView types. */
        public types: string[];

        /** TechnologyView parent. */
        public parent: string[];

        /** TechnologyView children. */
        public children: string[];

        /**
         * Creates a new TechnologyView instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TechnologyView instance
         */
        public static create(properties?: game.ITechnologyView): game.TechnologyView;

        /**
         * Encodes the specified TechnologyView message. Does not implicitly {@link game.TechnologyView.verify|verify} messages.
         * @param message TechnologyView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.ITechnologyView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TechnologyView message, length delimited. Does not implicitly {@link game.TechnologyView.verify|verify} messages.
         * @param message TechnologyView message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.ITechnologyView, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TechnologyView message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TechnologyView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.TechnologyView;

        /**
         * Decodes a TechnologyView message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TechnologyView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.TechnologyView;

        /**
         * Verifies a TechnologyView message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TechnologyView message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TechnologyView
         */
        public static fromObject(object: { [k: string]: any }): game.TechnologyView;

        /**
         * Creates a plain object from a TechnologyView message. Also converts values to other types if specified.
         * @param message TechnologyView
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.TechnologyView, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TechnologyView to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TechnologyView
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CreateProject. */
    interface ICreateProject {

        /** CreateProject name */
        name?: (string|null);

        /** CreateProject type */
        type?: (string|null);

        /** CreateProject subtype */
        subtype?: (string|null);

        /** CreateProject technologies */
        technologies?: (string[]|null);
    }

    /** Represents a CreateProject. */
    class CreateProject implements ICreateProject {

        /**
         * Constructs a new CreateProject.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.ICreateProject);

        /** CreateProject name. */
        public name: string;

        /** CreateProject type. */
        public type: string;

        /** CreateProject subtype. */
        public subtype: string;

        /** CreateProject technologies. */
        public technologies: string[];

        /**
         * Creates a new CreateProject instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CreateProject instance
         */
        public static create(properties?: game.ICreateProject): game.CreateProject;

        /**
         * Encodes the specified CreateProject message. Does not implicitly {@link game.CreateProject.verify|verify} messages.
         * @param message CreateProject message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.ICreateProject, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified CreateProject message, length delimited. Does not implicitly {@link game.CreateProject.verify|verify} messages.
         * @param message CreateProject message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.ICreateProject, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CreateProject message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CreateProject
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.CreateProject;

        /**
         * Decodes a CreateProject message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns CreateProject
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.CreateProject;

        /**
         * Verifies a CreateProject message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a CreateProject message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns CreateProject
         */
        public static fromObject(object: { [k: string]: any }): game.CreateProject;

        /**
         * Creates a plain object from a CreateProject message. Also converts values to other types if specified.
         * @param message CreateProject
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.CreateProject, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this CreateProject to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for CreateProject
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ProjectCreated. */
    interface IProjectCreated {

        /** ProjectCreated id */
        id?: (string|null);
    }

    /** Represents a ProjectCreated. */
    class ProjectCreated implements IProjectCreated {

        /**
         * Constructs a new ProjectCreated.
         * @param [properties] Properties to set
         */
        constructor(properties?: game.IProjectCreated);

        /** ProjectCreated id. */
        public id: string;

        /**
         * Creates a new ProjectCreated instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProjectCreated instance
         */
        public static create(properties?: game.IProjectCreated): game.ProjectCreated;

        /**
         * Encodes the specified ProjectCreated message. Does not implicitly {@link game.ProjectCreated.verify|verify} messages.
         * @param message ProjectCreated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: game.IProjectCreated, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProjectCreated message, length delimited. Does not implicitly {@link game.ProjectCreated.verify|verify} messages.
         * @param message ProjectCreated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: game.IProjectCreated, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProjectCreated message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ProjectCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): game.ProjectCreated;

        /**
         * Decodes a ProjectCreated message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ProjectCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): game.ProjectCreated;

        /**
         * Verifies a ProjectCreated message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProjectCreated message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProjectCreated
         */
        public static fromObject(object: { [k: string]: any }): game.ProjectCreated;

        /**
         * Creates a plain object from a ProjectCreated message. Also converts values to other types if specified.
         * @param message ProjectCreated
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: game.ProjectCreated, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProjectCreated to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ProjectCreated
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
