import { h, Fragment } from "preact";

export default function InfoView() {
  return (
    <Fragment>
      {/* INFO VIEW */}
      <div id="view-info" class="hidden space-y-6">
        <div id="dyn-profiles-container" class="columns-1 md:columns-2 gap-4"></div>
      </div>
    </Fragment>
  );
}
