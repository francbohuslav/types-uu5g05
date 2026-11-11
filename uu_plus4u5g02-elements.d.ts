declare module "uu_plus4u5g02-elements" {
  const ContentContainer: UU5.TComponent<
    UU5.TDefaultProps<Plus4U5ElementsTypes.ContentContainerProps>,
    React.ReactNode | ((opt: Plus4U5ElementsTypes.ContentContainerChildrenParams) => React.ReactNode)
  >;

  const IdentificationBlock: UU5.TComponent<
    UU5.TDefaultProps<Plus4U5ElementsTypes.IdentificationBlockProps>,
    React.ReactNode | ((opt: Plus4U5ElementsTypes.IdentificationBlockChildrenParams) => React.ReactNode)
  >;

  const Unauthenticated: UU5.TComponent<UU5.TDefaultProps<{}>>;

  const Error: ErrorComponent;
  const UnexpectedError: ErrorComponent;

  global {
    namespace Plus4U5ElementsTypes {
      interface IdentificationBlockProps {
        identificationType?: "basic" | "none";
        headerType?: string;
        header?: string;
        card?: any;
        headerSeparator?: boolean;
        actionList?: UU5Elements.TActionListItem[];
        info?: any;
        displayHelpCenter?: boolean;
        displayType?: string;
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
