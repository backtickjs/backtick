import {
  createJsxElement,
  prelude,
  type Client,
  type JsxElementOf,
  type ServerComponent,
} from "@backtickjs/core";
import type { JSX as SolidJSX } from "solid-js";

const cs = prelude`
  import { untrack } from "solid-js";
`;

export declare namespace JSX {
  export type FunctionMaybe<T = unknown> = SolidJSX.FunctionMaybe<T>;
  export type FunctionElement = SolidJSX.FunctionElement;
  export type Element = JsxElementOf<SolidJSX.Element>;
  export type ElementType =
    | string
    | ((props: never) => SolidJSX.Element)
    | ServerComponent<SolidJSX.Element | (() => SolidJSX.Element)>;
  export type ArrayElement = SolidJSX.ArrayElement;
  export type ElementClass = SolidJSX.ElementClass;
  export type ElementAttributesProperty = SolidJSX.ElementAttributesProperty;
  export type ElementChildrenAttribute = SolidJSX.ElementChildrenAttribute;
  export type EventHandler<T, E extends Event> = SolidJSX.EventHandler<T, E>;
  export type BoundEventHandler<
    T,
    E extends Event,
    EHandler extends EventHandler<T, any> = EventHandler<T, E>,
  > = SolidJSX.BoundEventHandler<T, E, EHandler>;
  export type EventHandlerUnion<
    T,
    E extends Event,
    EHandler extends EventHandler<T, any> = EventHandler<T, E>,
  > = SolidJSX.EventHandlerUnion<T, E, EHandler>;
  export type EventHandlerWithOptions<
    T,
    E extends Event,
    EHandler = EventHandler<T, E>,
  > = SolidJSX.EventHandlerWithOptions<T, E, EHandler>;
  export type EventHandlerWithOptionsUnion<
    T,
    E extends Event,
    EHandler extends EventHandler<T, any> = EventHandler<T, E>,
  > = SolidJSX.EventHandlerWithOptionsUnion<T, E, EHandler>;
  export type InputEventHandler<
    T,
    E extends InputEvent,
  > = SolidJSX.InputEventHandler<T, E>;
  export type InputEventHandlerUnion<
    T,
    E extends InputEvent,
  > = SolidJSX.InputEventHandlerUnion<T, E>;
  export type ChangeEventHandler<
    T,
    E extends Event,
  > = SolidJSX.ChangeEventHandler<T, E>;
  export type ChangeEventHandlerUnion<
    T,
    E extends Event,
  > = SolidJSX.ChangeEventHandlerUnion<T, E>;
  export type FocusEventHandler<
    T,
    E extends FocusEvent,
  > = SolidJSX.FocusEventHandler<T, E>;
  export type FocusEventHandlerUnion<
    T,
    E extends FocusEvent,
  > = SolidJSX.FocusEventHandlerUnion<T, E>;
  export type SerializableAttributeValue = SolidJSX.SerializableAttributeValue;
  export type IntrinsicAttributes = SolidJSX.IntrinsicAttributes;
  export type ClassList = SolidJSX.ClassList;
  export type CustomAttributes<T> = SolidJSX.CustomAttributes<T>;
  export type Accessor<T> = SolidJSX.Accessor<T>;
  export type Directives = SolidJSX.Directives;
  export type DirectiveFunctions = SolidJSX.DirectiveFunctions;
  export type ExplicitProperties = SolidJSX.ExplicitProperties;
  export type ExplicitAttributes = SolidJSX.ExplicitAttributes;
  export type ExplicitBoolAttributes = SolidJSX.ExplicitBoolAttributes;
  export type CustomEvents = SolidJSX.CustomEvents;
  export type CustomCaptureEvents = SolidJSX.CustomCaptureEvents;
  export type DirectiveAttributes = SolidJSX.DirectiveAttributes;
  export type DirectiveFunctionAttributes<T> =
    SolidJSX.DirectiveFunctionAttributes<T>;
  export type PropAttributes = SolidJSX.PropAttributes;
  export type AttrAttributes = SolidJSX.AttrAttributes;
  export type BoolAttributes = SolidJSX.BoolAttributes;
  export type OnAttributes<T> = SolidJSX.OnAttributes<T>;
  export type OnCaptureAttributes<T> = SolidJSX.OnCaptureAttributes<T>;
  export type WindowEventMap<T> = SolidJSX.WindowEventMap<T>;
  export type CustomEventHandlersCamelCase<T> =
    SolidJSX.CustomEventHandlersCamelCase<T>;
  export type CustomEventHandlersLowerCase<T> =
    SolidJSX.CustomEventHandlersLowerCase<T>;
  export type CustomEventHandlersNamespaced<T> =
    SolidJSX.CustomEventHandlersNamespaced<T>;
  export type DOMAttributes<T> = SolidJSX.DOMAttributes<T>;
  export type CSSProperties = SolidJSX.CSSProperties;
  export type HTMLAutocapitalize = SolidJSX.HTMLAutocapitalize;
  export type HTMLAutocomplete = SolidJSX.HTMLAutocomplete;
  export type HTMLDir = SolidJSX.HTMLDir;
  export type HTMLFormEncType = SolidJSX.HTMLFormEncType;
  export type HTMLFormMethod = SolidJSX.HTMLFormMethod;
  export type HTMLCrossorigin = SolidJSX.HTMLCrossorigin;
  export type HTMLReferrerPolicy = SolidJSX.HTMLReferrerPolicy;
  export type HTMLIframeSandbox = SolidJSX.HTMLIframeSandbox;
  export type HTMLLinkAs = SolidJSX.HTMLLinkAs;
  export type AriaAttributes = SolidJSX.AriaAttributes;
  export type HTMLAttributes<T> = SolidJSX.HTMLAttributes<T>;
  export type AnchorHTMLAttributes<T> = SolidJSX.AnchorHTMLAttributes<T>;
  export type AudioHTMLAttributes<T> = SolidJSX.AudioHTMLAttributes<T>;
  export type AreaHTMLAttributes<T> = SolidJSX.AreaHTMLAttributes<T>;
  export type BaseHTMLAttributes<T> = SolidJSX.BaseHTMLAttributes<T>;
  export type BdoHTMLAttributes<T> = SolidJSX.BdoHTMLAttributes<T>;
  export type BlockquoteHTMLAttributes<T> =
    SolidJSX.BlockquoteHTMLAttributes<T>;
  export type BodyHTMLAttributes<T> = SolidJSX.BodyHTMLAttributes<T>;
  export type ButtonHTMLAttributes<T> = SolidJSX.ButtonHTMLAttributes<T>;
  export type CanvasHTMLAttributes<T> = SolidJSX.CanvasHTMLAttributes<T>;
  export type CaptionHTMLAttributes<T> = SolidJSX.CaptionHTMLAttributes<T>;
  export type ColHTMLAttributes<T> = SolidJSX.ColHTMLAttributes<T>;
  export type ColgroupHTMLAttributes<T> = SolidJSX.ColgroupHTMLAttributes<T>;
  export type DataHTMLAttributes<T> = SolidJSX.DataHTMLAttributes<T>;
  export type DetailsHtmlAttributes<T> = SolidJSX.DetailsHtmlAttributes<T>;
  export type DialogHtmlAttributes<T> = SolidJSX.DialogHtmlAttributes<T>;
  export type EmbedHTMLAttributes<T> = SolidJSX.EmbedHTMLAttributes<T>;
  export type FieldsetHTMLAttributes<T> = SolidJSX.FieldsetHTMLAttributes<T>;
  export type FormHTMLAttributes<T> = SolidJSX.FormHTMLAttributes<T>;
  export type IframeHTMLAttributes<T> = SolidJSX.IframeHTMLAttributes<T>;
  export type ImgHTMLAttributes<T> = SolidJSX.ImgHTMLAttributes<T>;
  export type InputHTMLAttributes<T> = SolidJSX.InputHTMLAttributes<T>;
  export type ModHTMLAttributes<T> = SolidJSX.ModHTMLAttributes<T>;
  export type KeygenHTMLAttributes<T> = SolidJSX.KeygenHTMLAttributes<T>;
  export type LabelHTMLAttributes<T> = SolidJSX.LabelHTMLAttributes<T>;
  export type LiHTMLAttributes<T> = SolidJSX.LiHTMLAttributes<T>;
  export type LinkHTMLAttributes<T> = SolidJSX.LinkHTMLAttributes<T>;
  export type MapHTMLAttributes<T> = SolidJSX.MapHTMLAttributes<T>;
  export type MediaHTMLAttributes<T> = SolidJSX.MediaHTMLAttributes<T>;
  export type MenuHTMLAttributes<T> = SolidJSX.MenuHTMLAttributes<T>;
  export type MetaHTMLAttributes<T> = SolidJSX.MetaHTMLAttributes<T>;
  export type MeterHTMLAttributes<T> = SolidJSX.MeterHTMLAttributes<T>;
  export type QuoteHTMLAttributes<T> = SolidJSX.QuoteHTMLAttributes<T>;
  export type ObjectHTMLAttributes<T> = SolidJSX.ObjectHTMLAttributes<T>;
  export type OlHTMLAttributes<T> = SolidJSX.OlHTMLAttributes<T>;
  export type OptgroupHTMLAttributes<T> = SolidJSX.OptgroupHTMLAttributes<T>;
  export type OptionHTMLAttributes<T> = SolidJSX.OptionHTMLAttributes<T>;
  export type OutputHTMLAttributes<T> = SolidJSX.OutputHTMLAttributes<T>;
  export type ParamHTMLAttributes<T> = SolidJSX.ParamHTMLAttributes<T>;
  export type ProgressHTMLAttributes<T> = SolidJSX.ProgressHTMLAttributes<T>;
  export type ScriptHTMLAttributes<T> = SolidJSX.ScriptHTMLAttributes<T>;
  export type SelectHTMLAttributes<T> = SolidJSX.SelectHTMLAttributes<T>;
  export type HTMLSlotElementAttributes<T> =
    SolidJSX.HTMLSlotElementAttributes<T>;
  export type SourceHTMLAttributes<T> = SolidJSX.SourceHTMLAttributes<T>;
  export type StyleHTMLAttributes<T> = SolidJSX.StyleHTMLAttributes<T>;
  export type TdHTMLAttributes<T> = SolidJSX.TdHTMLAttributes<T>;
  export type TemplateHTMLAttributes<T> = SolidJSX.TemplateHTMLAttributes<T>;
  export type TextareaHTMLAttributes<T> = SolidJSX.TextareaHTMLAttributes<T>;
  export type ThHTMLAttributes<T> = SolidJSX.ThHTMLAttributes<T>;
  export type TimeHTMLAttributes<T> = SolidJSX.TimeHTMLAttributes<T>;
  export type TrackHTMLAttributes<T> = SolidJSX.TrackHTMLAttributes<T>;
  export type VideoHTMLAttributes<T> = SolidJSX.VideoHTMLAttributes<T>;
  export type WebViewHTMLAttributes<T> = SolidJSX.WebViewHTMLAttributes<T>;
  export type SVGPreserveAspectRatio = SolidJSX.SVGPreserveAspectRatio;
  export type ImagePreserveAspectRatio = SolidJSX.ImagePreserveAspectRatio;
  export type SVGUnits = SolidJSX.SVGUnits;
  export type CoreSVGAttributes<T> = SolidJSX.CoreSVGAttributes<T>;
  export type StylableSVGAttributes = SolidJSX.StylableSVGAttributes;
  export type TransformableSVGAttributes = SolidJSX.TransformableSVGAttributes;
  export type ConditionalProcessingSVGAttributes =
    SolidJSX.ConditionalProcessingSVGAttributes;
  export type ExternalResourceSVGAttributes =
    SolidJSX.ExternalResourceSVGAttributes;
  export type AnimationTimingSVGAttributes =
    SolidJSX.AnimationTimingSVGAttributes;
  export type AnimationValueSVGAttributes =
    SolidJSX.AnimationValueSVGAttributes;
  export type AnimationAdditionSVGAttributes =
    SolidJSX.AnimationAdditionSVGAttributes;
  export type AnimationAttributeTargetSVGAttributes =
    SolidJSX.AnimationAttributeTargetSVGAttributes;
  export type PresentationSVGAttributes = SolidJSX.PresentationSVGAttributes;
  export type AnimationElementSVGAttributes<T> =
    SolidJSX.AnimationElementSVGAttributes<T>;
  export type ContainerElementSVGAttributes<T> =
    SolidJSX.ContainerElementSVGAttributes<T>;
  export type FilterPrimitiveElementSVGAttributes<T> =
    SolidJSX.FilterPrimitiveElementSVGAttributes<T>;
  export type SingleInputFilterSVGAttributes =
    SolidJSX.SingleInputFilterSVGAttributes;
  export type DoubleInputFilterSVGAttributes =
    SolidJSX.DoubleInputFilterSVGAttributes;
  export type FitToViewBoxSVGAttributes = SolidJSX.FitToViewBoxSVGAttributes;
  export type GradientElementSVGAttributes<T> =
    SolidJSX.GradientElementSVGAttributes<T>;
  export type GraphicsElementSVGAttributes<T> =
    SolidJSX.GraphicsElementSVGAttributes<T>;
  export type LightSourceElementSVGAttributes<T> =
    SolidJSX.LightSourceElementSVGAttributes<T>;
  export type NewViewportSVGAttributes<T> =
    SolidJSX.NewViewportSVGAttributes<T>;
  export type ShapeElementSVGAttributes<T> =
    SolidJSX.ShapeElementSVGAttributes<T>;
  export type TextContentElementSVGAttributes<T> =
    SolidJSX.TextContentElementSVGAttributes<T>;
  export type ZoomAndPanSVGAttributes = SolidJSX.ZoomAndPanSVGAttributes;
  export type AnimateSVGAttributes<T> = SolidJSX.AnimateSVGAttributes<T>;
  export type AnimateMotionSVGAttributes<T> =
    SolidJSX.AnimateMotionSVGAttributes<T>;
  export type AnimateTransformSVGAttributes<T> =
    SolidJSX.AnimateTransformSVGAttributes<T>;
  export type CircleSVGAttributes<T> = SolidJSX.CircleSVGAttributes<T>;
  export type ClipPathSVGAttributes<T> = SolidJSX.ClipPathSVGAttributes<T>;
  export type DefsSVGAttributes<T> = SolidJSX.DefsSVGAttributes<T>;
  export type DescSVGAttributes<T> = SolidJSX.DescSVGAttributes<T>;
  export type EllipseSVGAttributes<T> = SolidJSX.EllipseSVGAttributes<T>;
  export type FeBlendSVGAttributes<T> = SolidJSX.FeBlendSVGAttributes<T>;
  export type FeColorMatrixSVGAttributes<T> =
    SolidJSX.FeColorMatrixSVGAttributes<T>;
  export type FeComponentTransferSVGAttributes<T> =
    SolidJSX.FeComponentTransferSVGAttributes<T>;
  export type FeCompositeSVGAttributes<T> =
    SolidJSX.FeCompositeSVGAttributes<T>;
  export type FeConvolveMatrixSVGAttributes<T> =
    SolidJSX.FeConvolveMatrixSVGAttributes<T>;
  export type FeDiffuseLightingSVGAttributes<T> =
    SolidJSX.FeDiffuseLightingSVGAttributes<T>;
  export type FeDisplacementMapSVGAttributes<T> =
    SolidJSX.FeDisplacementMapSVGAttributes<T>;
  export type FeDistantLightSVGAttributes<T> =
    SolidJSX.FeDistantLightSVGAttributes<T>;
  export type FeDropShadowSVGAttributes<T> =
    SolidJSX.FeDropShadowSVGAttributes<T>;
  export type FeFloodSVGAttributes<T> = SolidJSX.FeFloodSVGAttributes<T>;
  export type FeFuncSVGAttributes<T> = SolidJSX.FeFuncSVGAttributes<T>;
  export type FeGaussianBlurSVGAttributes<T> =
    SolidJSX.FeGaussianBlurSVGAttributes<T>;
  export type FeImageSVGAttributes<T> = SolidJSX.FeImageSVGAttributes<T>;
  export type FeMergeSVGAttributes<T> = SolidJSX.FeMergeSVGAttributes<T>;
  export type FeMergeNodeSVGAttributes<T> =
    SolidJSX.FeMergeNodeSVGAttributes<T>;
  export type FeMorphologySVGAttributes<T> =
    SolidJSX.FeMorphologySVGAttributes<T>;
  export type FeOffsetSVGAttributes<T> = SolidJSX.FeOffsetSVGAttributes<T>;
  export type FePointLightSVGAttributes<T> =
    SolidJSX.FePointLightSVGAttributes<T>;
  export type FeSpecularLightingSVGAttributes<T> =
    SolidJSX.FeSpecularLightingSVGAttributes<T>;
  export type FeSpotLightSVGAttributes<T> =
    SolidJSX.FeSpotLightSVGAttributes<T>;
  export type FeTileSVGAttributes<T> = SolidJSX.FeTileSVGAttributes<T>;
  export type FeTurbulanceSVGAttributes<T> =
    SolidJSX.FeTurbulanceSVGAttributes<T>;
  export type FilterSVGAttributes<T> = SolidJSX.FilterSVGAttributes<T>;
  export type ForeignObjectSVGAttributes<T> =
    SolidJSX.ForeignObjectSVGAttributes<T>;
  export type GSVGAttributes<T> = SolidJSX.GSVGAttributes<T>;
  export type ImageSVGAttributes<T> = SolidJSX.ImageSVGAttributes<T>;
  export type LineSVGAttributes<T> = SolidJSX.LineSVGAttributes<T>;
  export type LinearGradientSVGAttributes<T> =
    SolidJSX.LinearGradientSVGAttributes<T>;
  export type MarkerSVGAttributes<T> = SolidJSX.MarkerSVGAttributes<T>;
  export type MaskSVGAttributes<T> = SolidJSX.MaskSVGAttributes<T>;
  export type MetadataSVGAttributes<T> = SolidJSX.MetadataSVGAttributes<T>;
  export type MPathSVGAttributes<T> = SolidJSX.MPathSVGAttributes<T>;
  export type PathSVGAttributes<T> = SolidJSX.PathSVGAttributes<T>;
  export type PatternSVGAttributes<T> = SolidJSX.PatternSVGAttributes<T>;
  export type PolygonSVGAttributes<T> = SolidJSX.PolygonSVGAttributes<T>;
  export type PolylineSVGAttributes<T> = SolidJSX.PolylineSVGAttributes<T>;
  export type RadialGradientSVGAttributes<T> =
    SolidJSX.RadialGradientSVGAttributes<T>;
  export type RectSVGAttributes<T> = SolidJSX.RectSVGAttributes<T>;
  export type SetSVGAttributes<T> = SolidJSX.SetSVGAttributes<T>;
  export type StopSVGAttributes<T> = SolidJSX.StopSVGAttributes<T>;
  export type SvgSVGAttributes<T> = SolidJSX.SvgSVGAttributes<T>;
  export type SwitchSVGAttributes<T> = SolidJSX.SwitchSVGAttributes<T>;
  export type SymbolSVGAttributes<T> = SolidJSX.SymbolSVGAttributes<T>;
  export type TextSVGAttributes<T> = SolidJSX.TextSVGAttributes<T>;
  export type TextPathSVGAttributes<T> = SolidJSX.TextPathSVGAttributes<T>;
  export type TSpanSVGAttributes<T> = SolidJSX.TSpanSVGAttributes<T>;
  export type UseSVGAttributes<T> = SolidJSX.UseSVGAttributes<T>;
  export type ViewSVGAttributes<T> = SolidJSX.ViewSVGAttributes<T>;
  export type MathMLAttributes<T> = SolidJSX.MathMLAttributes<T>;
  export type MathMLAnnotationElementAttributes<T> =
    SolidJSX.MathMLAnnotationElementAttributes<T>;
  export type MathMLAnnotationXmlElementAttributes<T> =
    SolidJSX.MathMLAnnotationXmlElementAttributes<T>;
  export type MathMLMactionElementAttributes<T> =
    SolidJSX.MathMLMactionElementAttributes<T>;
  export type MathMLMathElementAttributes<T> =
    SolidJSX.MathMLMathElementAttributes<T>;
  export type MathMLMerrorElementAttributes<T> =
    SolidJSX.MathMLMerrorElementAttributes<T>;
  export type MathMLMfracElementAttributes<T> =
    SolidJSX.MathMLMfracElementAttributes<T>;
  export type MathMLMiElementAttributes<T> =
    SolidJSX.MathMLMiElementAttributes<T>;
  export type MathMLMmultiscriptsElementAttributes<T> =
    SolidJSX.MathMLMmultiscriptsElementAttributes<T>;
  export type MathMLMnElementAttributes<T> =
    SolidJSX.MathMLMnElementAttributes<T>;
  export type MathMLMoElementAttributes<T> =
    SolidJSX.MathMLMoElementAttributes<T>;
  export type MathMLMoverElementAttributes<T> =
    SolidJSX.MathMLMoverElementAttributes<T>;
  export type MathMLMpaddedElementAttributes<T> =
    SolidJSX.MathMLMpaddedElementAttributes<T>;
  export type MathMLMphantomElementAttributes<T> =
    SolidJSX.MathMLMphantomElementAttributes<T>;
  export type MathMLMprescriptsElementAttributes<T> =
    SolidJSX.MathMLMprescriptsElementAttributes<T>;
  export type MathMLMrootElementAttributes<T> =
    SolidJSX.MathMLMrootElementAttributes<T>;
  export type MathMLMrowElementAttributes<T> =
    SolidJSX.MathMLMrowElementAttributes<T>;
  export type MathMLMsElementAttributes<T> =
    SolidJSX.MathMLMsElementAttributes<T>;
  export type MathMLMspaceElementAttributes<T> =
    SolidJSX.MathMLMspaceElementAttributes<T>;
  export type MathMLMsqrtElementAttributes<T> =
    SolidJSX.MathMLMsqrtElementAttributes<T>;
  export type MathMLMstyleElementAttributes<T> =
    SolidJSX.MathMLMstyleElementAttributes<T>;
  export type MathMLMsubElementAttributes<T> =
    SolidJSX.MathMLMsubElementAttributes<T>;
  export type MathMLMsubsupElementAttributes<T> =
    SolidJSX.MathMLMsubsupElementAttributes<T>;
  export type MathMLMsupElementAttributes<T> =
    SolidJSX.MathMLMsupElementAttributes<T>;
  export type MathMLMtableElementAttributes<T> =
    SolidJSX.MathMLMtableElementAttributes<T>;
  export type MathMLMtdElementAttributes<T> =
    SolidJSX.MathMLMtdElementAttributes<T>;
  export type MathMLMtextElementAttributes<T> =
    SolidJSX.MathMLMtextElementAttributes<T>;
  export type MathMLMtrElementAttributes<T> =
    SolidJSX.MathMLMtrElementAttributes<T>;
  export type MathMLMunderElementAttributes<T> =
    SolidJSX.MathMLMunderElementAttributes<T>;
  export type MathMLMunderoverElementAttributes<T> =
    SolidJSX.MathMLMunderoverElementAttributes<T>;
  export type MathMLSemanticsElementAttributes<T> =
    SolidJSX.MathMLSemanticsElementAttributes<T>;
  export type MathMLMencloseElementAttributes<T> =
    SolidJSX.MathMLMencloseElementAttributes<T>;
  export type MathMLMfencedElementAttributes<T> =
    SolidJSX.MathMLMfencedElementAttributes<T>;
  export type HTMLElementTags = SolidJSX.HTMLElementTags;
  export type HTMLElementDeprecatedTags = SolidJSX.HTMLElementDeprecatedTags;
  export type SVGElementTags = SolidJSX.SVGElementTags;
  export type MathMLElementTags = SolidJSX.MathMLElementTags;
  export type IntrinsicElements = SolidJSX.IntrinsicElements;
}

/**
 * `<>` and `<Fragment>`, as `solid-js/h/jsx-runtime` types it. Always an
 * array, so a single child that is a script stays a child, read where it
 * stands, rather than a script the fragment drew.
 */
export function Fragment(props: {
  children?: unknown;
}): Client<SolidJSX.Element> {
  // The bundler writes the array as it is: a Solid array element.
  return [props.children] as unknown as Client<SolidJSX.Element>;
}

// A server component's element: what it answers, read untracked, as Solid runs
// a component, so what it reads while it sets up doesn't build it again where
// it stands. `untrack` rather than `createComponent`, which would make a
// computation where the answer is made at load, outside every root.
export function jsx(
  type: JSX.ElementType,
  props: unknown,
): Client<SolidJSX.Element> {
  // Core's element, as this package types it: a stand-in for a Solid element.
  const element = createJsxElement(type, props) as Client<SolidJSX.Element>;
  return cs`untrack(() => $element)`;
}

export const jsxs = jsx;
// What a development build of the JSX transform calls, as Bun does.
export const jsxDEV = jsx;
