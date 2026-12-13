export type _$ = {
    type: string;
    _p: any;
    _pp: any;
    custom?: any;
    $d?: any;
    el?: any;
};
export type Events = "msg";
export type _p_TYP = {
    my: any;
    custom: any;
    f: {
        name: (v: string) => string;
        get_lib: (v: {
            name: string;
            run_from: any;
        }) => any;
        set_theme: (v: {
            name: string;
            el_id: string;
        }) => any;
        path: (v: string) => string;
        uuid: () => string;
        wait_until: (conditionFn: () => boolean, interval?: number) => Promise<void>;
        call: (event: Events, _$: _$) => any;
        listen: (event: Events, handler: (_$: _$) => any | Promise<any>) => any;
        new_emitter: () => {
            emit: (event: Events, _$: _$) => any;
            on: (event: Events, handler: (_$: _$) => any | Promise<any>) => any;
        };
    };
};
export type _pp_TYP = {
    data: {
        curr: {
            id: string;
            type: string;
            custom: any;
            data: {
                data: string;
                my: any;
            };
        };
    };
};
