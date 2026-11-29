import * as Native from "band_chart";
import * as Data from "band_chart_props";
import { Session } from "kryon/session";

export interface BandChartProps {
    session: Session;
    props: Data.BandChartProps;
    points: Data.BandChartPoint[];
    bands: Data.BandChartBand[];
}

export function BandChart(widget: BandChartProps): Data.BandChartResult {
    return Native.BandChart(widget.session, widget.props, widget.points, widget.bands);
}
