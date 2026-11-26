declare module "uu_plus4u5g02-elements" {
  const ContentContainer: UU5.TComponent<
    UU5.TDefaultProps<Plus4U5ElementsTypes.ContentContainerProps>,
    | React.ReactNode
    | ((opt: Plus4U5ElementsTypes.ContentContainerChildrenParams) => React.ReactNode)
  >;

  const IdentificationBlock: UU5.TComponent<
    UU5.TDefaultProps<Plus4U5ElementsTypes.IdentificationBlockProps>,
    | React.ReactNode
    | ((opt: Plus4U5ElementsTypes.IdentificationBlockChildrenParams) => React.ReactNode)
  >;

  const Unauthenticated: UU5.TComponent<UU5.TDefaultProps<{}>>;

  const Error: ErrorComponent;
  const UnexpectedError: ErrorComponent;

  global {
    namespace Plus4U5ElementsTypes {
      type IdentificationBlockUnit = number | string;

      type IdentificationBlockDrawerType = "elevated" | "flat" | "collapsible";

      interface IdentificationBlockLsSettings {
        /** baseUri where requests will be sent according to the content of the component */
        baseUri?: string;
        /** List of tags which must be supported in the used awid */
        tagList?: string[];
        /** Topic which must be supported in the used awid */
        topic?: string;
      }

      interface IdentificationBlockInfo {
        /** Custom info about the content of the component */
        help?: React.ReactNode;
        /** @since 1.27.0 */
        fls?: IdentificationBlockLsSettings;
        /** @since 1.27.0 */
        sls?: IdentificationBlockLsSettings;
        /** @since 1.26.0 uu5Tag of the component which the info belongs to */
        uu5Tag?: string;
        /** @since 1.26.0 Array of button props; a custom button component can be set via `{ component: MyComponent }` */
        actionList?: UU5Elements.TActionListItem[];
        /** @since 1.37.0 */
        displayAwidAbout?: boolean | { label?: React.ReactNode };
        /** @since 1.37.0 */
        displayAsidAbout?: boolean | { label?: React.ReactNode };
        /** @since 1.21.0 @deprecated 1.27.0 Use `fls.baseUri`. */
        flsBaseUri?: string;
        /** @since 1.21.0 @deprecated 1.27.0 Use `sls.baseUri`. */
        slsBaseUri?: string;
      }

      interface IdentificationBlockTabItem {
        label?: React.ReactNode;
        icon?: UUGds.GdsIcon | string;
        code?: string;
        iconAnimation?: "rotate" | "none";
        onClick?: (event: React.MouseEvent) => void;
      }

      interface IdentificationBlockFooterParams {
        style: {
          paddingTop: string;
          paddingBottom: string;
          paddingLeft: string;
          paddingRight: string;
        };
      }

      /**
       * Props of Plus4U5Elements.IdentificationBlock (own props + props of Uu5Elements.Block).
       * Props `id`, `className`, `style`, `elementRef`, `elementAttrs`, `nestingLevel` and `children`
       * come from UU5.TBaseProps / UU5.TComponent.
       */
      interface IdentificationBlockProps {
        /** @default "full" */
        card?: string;
        /**
         * @default "title"
         * @since 1.23.0 "positionBar" - if card is "none", the header is changed to PositionBar.
         */
        headerType?: "title" | "heading" | "positionBar";
        /** @default false */
        collapsible?: boolean;
        /** @since 1.2.0 */
        identificationType?: undefined | "basic" | "none";
        info?: React.ReactNode | IdentificationBlockInfo;
        /** @default [] */
        actionList?: UU5Elements.TActionListItem[];
        header?: React.ReactNode;
        /** @default false */
        headerSeparator?: boolean;
        /** Used only for headerType="heading". */
        level?: number;
        /** @since 1.9.0 function variant */
        footer?: React.ReactNode | ((params: IdentificationBlockFooterParams) => React.ReactNode);
        /** @default false */
        footerSeparator?: boolean;
        /** @default false @deprecated 1.16.0 */
        initialDisplayInfo?: boolean;
        /** @default false */
        initialCollapsed?: boolean;
        /** @deprecated Use maxHeight. */
        contentMaxHeight?: IdentificationBlockUnit;
        /** @since 1.11.0 */
        lsi?: Record<string, UU5.TLsi>;
        /** @default "m" */
        size?: UU5.TSize;
        /** @default "building" */
        colorScheme?: string;
        /** @default "common" */
        significance?: UU5Elements.TSignificance;
        /** @deprecated 1.7.0 */
        background?: "light" | "dark" | "full" | "soft";
        maxWidth?: IdentificationBlockUnit;
        /** @default "moderate" */
        borderRadius?: string;
        height?: IdentificationBlockUnit;
        minHeight?: IdentificationBlockUnit;
        maxHeight?: IdentificationBlockUnit;
        headerSeparatorColorScheme?: string;
        id?: string;
        disabled?: boolean;
        hidden?: boolean;
        noPrint?: boolean;
        fullTextSearchPriority?: 0 | 1 | 2 | 3 | 4 | 5;
        /** @default true @since 1.36.0 */
        displayHelpCenter?: boolean;
        side?:
          | React.ReactNode
          | ((params: {
              open: boolean;
              type: IdentificationBlockDrawerType;
              style: React.CSSProperties;
            }) => React.ReactNode);
        sideWidth?: number;
        sideType?: IdentificationBlockDrawerType | Record<UU5.TSize, IdentificationBlockDrawerType>;
        sideOpen?: boolean;
        onSideChange?: (event: UU5.TDataEvent<{ open: boolean }>) => void;
        tabList?: IdentificationBlockTabItem[];
        tabCode?: string;
        onTabCodeChange?: (event: UU5.TDataEvent<{ tabCode: string }>) => void;
        /** @default false */
        collapsed?: boolean;
        onCollapsedChange?: (event: UU5.TDataEvent<{ collapsed: boolean }>) => void;
        sideIcon?: UUGds.GdsIcon | string;
        /** @default false */
        headerSticky?: boolean;
        /** @default false */
        footerSticky?: boolean;
        /** @default false */
        restrainedHeader?: boolean | { elevation?: boolean };
      }

      interface IdentificationBlockChildrenParams {
        style: {
          paddingTop: string;
          paddingBottom: string;
          paddingLeft: string;
          paddingRight: string;
        };
      }

      interface ContentContainerProps extends IdentificationBlockProps {
        title?: React.ReactNode;
        subtitle?: React.ReactNode;
        nestingLevelList?: UU5.TNestingLevel[];
        displayAsModal?: boolean;
        icon?: UUGds.GdsIcon;
        onClose?: (event: Event) => void;
        getCopyOptions?: () => any;
        height?: number | string;
        minHeight?: number | string;
        maxHeight?: number | string;
        displayType?: string;
      }

      interface ContentContainerChildrenParams extends IdentificationBlockChildrenParams {
        nestingLevel: UU5.TNestingLevel;
        padding: { left: number; right: number; top: number; bottom: number };
        style: {
          paddingTop: string;
          paddingBottom: string;
          paddingLeft: string;
          paddingRight: string;
        };
        displayType: any;
        refreshKey: any;
        actionList: any;
        tabCode: string | undefined;
        detailTarget?: string | ((...args: any[]) => any);
        detailOpen?: boolean;
        closeDetail?: () => void;
      }
    }
  }
}

type ErrorComponent = UU5.TComponent<
  UU5.TDefaultProps<{
    title?: React.ReactNode;
    error?: any;
  }>
>;
