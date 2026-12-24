import { IColor } from './color.interface';
import { IUtility } from './preset.interface';
import { IFileConfig } from './files.interface';

export interface IEnvConfig {
    global: {
        silent: boolean;
        /** "squircle" draws continuous corners where the browser can (corner-shape), "round" (default) changes nothing */
        corners?: 'round' | 'squircle';
    };

    utilities: IUtility[];
    files: IFileConfig;

    /** User-given classes to force the css rule creation */
    force: string[];

    colors: IColor;

    /** Name of a built-in colour preset ("anubis" or "shadcn"), user `colors` are merged per key on top (null removes a key) */
    extends?: string;
    /** npm packages exposing a `anubis.force.json` fragment, whose classes are added to `force` */
    packages?: string[];

    states: string[];
    [key: string]: any;
}
